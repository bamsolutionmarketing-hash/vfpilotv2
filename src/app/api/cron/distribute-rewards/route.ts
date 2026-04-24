import { NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

// Use Service Role key for Cron to bypass RLS
const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
)

export async function GET(req: Request) {
  // Verify Cron Auth (Optional but recommended)
  const authHeader = req.headers.get('authorization')
  if (process.env.CRON_SECRET && authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return new Response('Unauthorized', { status: 401 })
  }

  try {
    // 1. Fetch settled competitions with pending rewards
    const { data: competitions, error: compError } = await supabaseAdmin
      .from('trading_competitions')
      .select('*')
      .eq('status', 'settled')
      .eq('rewards_distributed', false)

    if (compError) throw compError
    if (!competitions || competitions.length === 0) {
      return NextResponse.json({ message: 'No pending rewards to distribute' })
    }

    const results = []

    for (const comp of competitions) {
      // 2. Get top participants
      const { data: entries, error: entryError } = await supabaseAdmin
        .from('competition_entries')
        .select('user_id, rank, pnl_percent')
        .eq('competition_id', comp.id)
        .order('rank', { ascending: true })

      if (entryError) continue

      const prizes = comp.prizes || []
      const distribution = []

      for (const entry of entries) {
        const prize = prizes.find((p: any) => p.rank === entry.rank)
        if (!prize) continue

        // 3. Process Reward based on type
        if (prize.type === 'vfc') {
          await supabaseAdmin.rpc('increment_arcade_balance', { 
            p_user_id: entry.user_id, 
            p_amount: prize.amount 
          })
        } else if (prize.type === 'xp') {
          await supabaseAdmin.from('xp_events').insert({
            user_id: entry.user_id,
            amount: prize.amount,
            reason: `Competition Reward: ${comp.name} (Rank ${entry.rank})`
          })
        } else if (prize.type === 'reward_id') {
          await supabaseAdmin.from('user_rewards').insert({
            user_id: entry.user_id,
            reward_id: prize.reward_id,
            metadata: { source: 'competition', competition_id: comp.id, rank: entry.rank }
          })
        }

        distribution.push({ user_id: entry.user_id, rank: entry.rank, prize: prize.type })
      }

      // 4. Mark as distributed
      await supabaseAdmin
        .from('trading_competitions')
        .update({ rewards_distributed: true })
        .eq('id', comp.id)

      results.push({ competition: comp.name, distributed_to: distribution.length })
    }

    return NextResponse.json({ success: true, processed: results })
  } catch (err: any) {
    console.error('Reward Distribution Error:', err)
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}
