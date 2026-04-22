'use server'

import { supabaseServer } from '@/lib/supabase/server'
import { NormalizedTrade, NormalizedTransaction } from '@/lib/capital/import-normalization'

interface ImportResult {
  success: boolean
  imported: number
  skipped: number
  total_pnl: number
  batch_id?: string
  error?: string
}

export async function importTradesAction(
  data: (NormalizedTrade | NormalizedTransaction)[],
  format: string,
  filename: string
): Promise<ImportResult> {
  try {
    // 1. Get current user
    const { data: { user }, error: authError } = await supabaseServer.auth.getUser()
    if (authError || !user) {
      return { success: false, imported: 0, skipped: 0, total_pnl: 0, error: 'Bạn cần đăng nhập để thực hiện chức năng này.' }
    }

    const userId = user.id

    // 2. Create Import Batch
    const { data: batch, error: batchError } = await supabaseServer
      .from('import_batches')
      .insert({
        user_id: userId,
        filename,
        total_records: data.length,
        status: 'pending',
        total_pnl: 0
      })
      .select()
      .single()

    if (batchError || !batch) {
      return { success: false, imported: 0, skipped: 0, total_pnl: 0, error: 'Không thể tạo lịch sử import.' }
    }

    let importedCount = 0
    let skippedCount = 0
    let totalPnl = 0

    // 3. Process records
    // We do this in a loop for simplicity, but in production with large files, 
    // bulk inserts are better. For now, we follow the user's "normalize and import" request.
    
    for (const item of data) {
      // Improved Deduplication: Check by external_id FIRST (most reliable)
      if (item.external_id) {
        const { data: existingPos } = await supabaseServer
          .from('positions')
          .select('id')
          .eq('user_id', userId)
          .eq('external_id', item.external_id)
          .maybeSingle()

        const { data: existingTx } = await supabaseServer
          .from('transactions')
          .select('id')
          .eq('user_id', userId)
          .eq('external_id', item.external_id)
          .maybeSingle()

        if (existingPos || existingTx) {
          skippedCount++
          continue
        }
      } else {
        // Fallback deduplication by matching characteristics
        const { data: existing } = await supabaseServer
          .from('transactions')
          .select('id')
          .match({ 
            user_id: userId,
            symbol: item.symbol,
            amount: 'amount' in item ? item.amount : item.quantity,
            date: 'date' in item ? item.date.toISOString() : item.opened_at.toISOString()
          })
          .maybeSingle()

        if (existing) {
          skippedCount++
          continue
        }
      }

      if ('opened_at' in item) {
        // It's a Trade (NormalizedTrade)
        const { error: posError } = await supabaseServer
          .from('positions')
          .insert({
            user_id: userId,
            symbol: item.symbol,
            direction: item.direction,
            asset_class: item.asset_class,
            entry_price: item.entry_price,
            exit_price: item.exit_price,
            quantity: item.quantity,
            realized_pnl: item.realized_pnl,
            opened_at: item.opened_at.toISOString(),
            closed_at: item.closed_at?.toISOString(),
            status: 'CLOSED',
            import_batch_id: batch.id,
            external_id: item.external_id
          })

        if (!posError) {
          importedCount++
          totalPnl += item.realized_pnl || 0
        } else {
          console.error('Position insert error:', posError)
        }
      } else if ('type' in item) {
        // It's a Transaction (NormalizedTransaction)
        const { error: txError } = await supabaseServer
          .from('transactions')
          .insert({
            user_id: userId,
            type: item.type,
            symbol: item.symbol,
            amount: item.amount,
            date: item.date.toISOString(),
            fee_amount: item.fee_amount || 0,
            note: item.note,
            import_batch_id: batch.id,
            external_id: item.external_id
          })

        if (!txError) {
          importedCount++
        } else {
          console.error('Transaction insert error:', txError)
        }
      }
    }

    // 4. Update or Initialize Business Capital
    const { data: capital } = await supabaseServer
      .from('business_capital')
      .select('*')
      .eq('user_id', userId)
      .maybeSingle()

    const currentRealizedPnl = parseFloat(capital?.realized_pnl || '0')
    const currentBalance = parseFloat(capital?.balance || '0')
    const currentEquity = parseFloat(capital?.equity || '0')
    const currentHWM = parseFloat(capital?.high_water_mark || '0')

    const newRealizedPnl = currentRealizedPnl + totalPnl
    const newBalance = currentBalance + totalPnl
    const newEquity = currentEquity + totalPnl
    const newHighWaterMark = Math.max(currentHWM, newEquity)

    await supabaseServer
      .from('business_capital')
      .upsert({
        user_id: userId,
        realized_pnl: newRealizedPnl,
        balance: newBalance,
        equity: newEquity,
        high_water_mark: newHighWaterMark,
        updated_at: new Date().toISOString()
      }, { onConflict: 'user_id' })

    // 5. Finalize Batch
    await supabaseServer
      .from('import_batches')
      .update({
        status: 'completed',
        imported_records: importedCount,
        skipped_records: skippedCount,
        total_pnl: totalPnl
      })
      .eq('id', batch.id)

    return {
      success: true,
      imported: importedCount,
      skipped: skippedCount,
      total_pnl: totalPnl,
      batch_id: batch.id
    }

  } catch (err: any) {
    console.error('Import action error:', err)
    return { success: false, imported: 0, skipped: 0, total_pnl: 0, error: err.message }
  }
}
