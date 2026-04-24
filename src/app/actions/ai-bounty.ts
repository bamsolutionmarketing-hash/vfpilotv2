'use server'

import { supabaseServer as supabase } from '@/lib/supabase/server'
import { callAI } from '@/lib/ai-client'

export async function generateSystemBounties() {
  try {
    // 1. Count real users
    const { count, error: countError } = await supabase
      .from('user_profiles')
      .select('*', { count: 'exact', head: true })
      .eq('role', 'user')

    if (countError) throw countError

    const userCount = count || 0
    const targetBountyCount = Math.max(1, Math.floor(userCount / 10))

    // 2. Check current open system bounties
    const { count: currentCount, error: fetchError } = await supabase
      .from('bazaar_bounties')
      .select('*', { count: 'exact', head: true })
      .eq('is_system', true)
      .eq('status', 'open')

    if (fetchError) throw fetchError

    const needed = targetBountyCount - (currentCount || 0)

    if (needed <= 0) return { message: 'Bounty count already at target.', count: currentCount }

    // 3. Call AI to generate bounties
    const prompt = `You are the Syndicate Intelligence System. 
Generate ${needed} tactical intelligence gathering tasks for financial markets.
Focus on: Social media sentiment, whale movements, crypto news, and macro trends.
Language: Vietnamese.
Format: JSON array of objects with { title, description, reward_vfc }.
Reward should be between 400 and 700 VFC based on difficulty.
Example:
{
  "title": "Điều tra tâm lý cộng đồng về ETH ETF",
  "description": "Thu thập 3 nguồn tin khác nhau từ X (Twitter) và Telegram về việc trì hoãn ETH ETF. Đưa ra nhận xét về tâm lý chung của cộng đồng.",
  "reward_vfc": 1200
}`

    const aiResponse = await callAI([
      { role: 'system', content: 'You are a professional intelligence officer for a financial syndicate. Return only raw JSON.' },
      { role: 'user', content: prompt }
    ], { temperature: 0.8 })

    // Parse AI Response (assuming AI returns a JSON array or a JSON block)
    let tasks = []
    try {
      const cleanJson = aiResponse.content.replace(/```json|```/g, '').trim()
      tasks = JSON.parse(cleanJson)
      if (!Array.isArray(tasks)) tasks = tasks.tasks || []
    } catch (e) {
      console.error('Failed to parse AI response:', aiResponse.content)
      return { error: 'AI returned invalid format.' }
    }

    // 4. Insert into DB
    const { data, error: insertError } = await supabase
      .from('bazaar_bounties')
      .insert(tasks.map((t: any) => ({
        ...t,
        is_system: true,
        job_type: 'request',
        status: 'open'
      })))

    if (insertError) throw insertError

    return { success: true, count: tasks.length }
  } catch (error: any) {
    console.error('Bounty generation failed:', error)
    return { error: error.message }
  }
}

export async function reviewBountySubmission(submissionId: string) {
  try {
    // 1. Get submission and bounty info
    const { data: submission, error: subError } = await supabase
      .from('bounty_submissions')
      .select('*, bounty:bazaar_bounties(*)')
      .eq('id', submissionId)
      .single()

    if (subError || !submission) throw subError || new Error('Submission not found')

    // 2. Call AI to review
    const prompt = `Review this intelligence report for accuracy and value.
Mission: ${submission.bounty.title}
Requirement: ${submission.bounty.description}
User Submission: ${submission.content}
User Proof Links: ${submission.proof_links?.join(', ')}

Evaluate on a scale of 1-100.
If score >= 60, it is accepted.
Return JSON: { score, feedback, approved: boolean, intelligence_summary, category, importance (1-5) }
Language: Vietnamese.`

    const aiResponse = await callAI([
      { role: 'system', content: 'You are a strict intelligence analyst. Evaluate the report for truthfulness and strategic value.' },
      { role: 'user', content: prompt }
    ])

    let review = { score: 0, feedback: '', approved: false, intelligence_summary: '', category: 'market_news', importance: 3 }
    try {
      const cleanJson = aiResponse.content.replace(/```json|```/g, '').trim()
      review = JSON.parse(cleanJson)
    } catch (e) {
      console.error('Review parse failed:', aiResponse.content)
      return { error: 'Review failed.' }
    }

    // 3. Update DB
    const { error: updateError } = await supabase
      .from('bounty_submissions')
      .update({
        ai_review_score: review.score,
        ai_feedback: review.feedback,
        status: review.approved ? 'approved' : 'rejected'
      })
      .eq('id', submissionId)

    if (updateError) throw updateError

    if (review.approved) {
      // 4. Create Intelligence Feed Entry
      await supabase.from('intelligence_feed').insert({
        bounty_id: submission.bounty.id,
        user_id: submission.user_id,
        title: submission.bounty.title,
        content: review.intelligence_summary || submission.content,
        ai_summary: review.intelligence_summary,
        category: review.category,
        importance: review.importance
      })

      // 5. Reward user VFC (this logic should be in a separate wallet action, but I'll mark bounty as claimed)
      await supabase.from('bazaar_bounties').update({ status: 'verified' }).eq('id', submission.bounty.id)
      
      // Note: Actual VFC transfer needs to be implemented in wallet system
    }

    return { success: true, review }
  } catch (error: any) {
    console.error('Review failed:', error)
    return { error: error.message }
  }
}

export async function submitBounty(bountyId: string, userId: string, content: string, proofLinks: string[]) {
  try {
    const { data, error } = await supabase
      .from('bounty_submissions')
      .insert({
        bounty_id: bountyId,
        user_id: userId,
        content,
        proof_links: proofLinks,
        status: 'pending'
      })
      .select()
      .single()

    if (error) throw error

    // If it's a system bounty, trigger AI review immediately
    const { data: bounty } = await supabase.from('bazaar_bounties').select('is_system').eq('id', bountyId).single()
    
    if (bounty?.is_system) {
      // In a real app, this might be a background job. Here we do it inline for speed.
      // We don't await it to avoid blocking the user response, or we can await it if we want instant feedback.
      reviewBountySubmission(data.id)
    }

    return { success: true, submissionId: data.id }
  } catch (error: any) {
    console.error('Submission failed:', error)
    return { error: error.message }
  }
}
