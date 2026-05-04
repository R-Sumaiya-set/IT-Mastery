import { supabaseAdmin } from '@/lib/supabaseAdmin'
import { NextRequest, NextResponse } from 'next/server'

const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD!

// ─────────────────────────────────────────────────────────
// GET /api/rankings
// Public — loads the leaderboard sorted by best score
// ─────────────────────────────────────────────────────────
export async function GET() {
  const { data, error } = await supabaseAdmin
    .from('rankings')
    .select('*')
    .order('pct',   { ascending: false })  // highest % first
    .order('score', { ascending: false })  // then highest raw score
    .limit(100)                            // max 100 entries shown

  if (error) {
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    )
  }

  return NextResponse.json(data)
}

// ─────────────────────────────────────────────────────────
// POST /api/rankings
// Public — any student can save their score
// Body: { student_name, avatar, score, total, pct,
//         quiz_id, quiz_title, curriculum, unit }
// ─────────────────────────────────────────────────────────
export async function POST(req: NextRequest) {
  const body = await req.json()

  const {
    student_name,
    avatar,
    score,
    total,
    pct,
    quiz_id,
    quiz_title,
    curriculum,
    unit,
  } = body

  // Basic validation
  if (!student_name || score === undefined || !total) {
    return NextResponse.json(
      { error: 'Name, score and total are required' },
      { status: 400 }
    )
  }

  // Make sure the name is not too long
  if (student_name.length > 30) {
    return NextResponse.json(
      { error: 'Name must be 30 characters or less' },
      { status: 400 }
    )
  }

  const { data, error } = await supabaseAdmin
    .from('rankings')
    .insert({
      student_name,
      avatar:     avatar || '🦁',
      score:      Number(score),
      total:      Number(total),
      pct:        Number(pct),
      quiz_id,
      quiz_title,
      curriculum,
      unit,
    })
    .select()
    .single()

  if (error) {
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    )
  }

  return NextResponse.json(data, { status: 201 })
}

// ─────────────────────────────────────────────────────────
// DELETE /api/rankings?id=123        → delete one entry
// DELETE /api/rankings?all=true      → clear everything
// Admin only
// ─────────────────────────────────────────────────────────
export async function DELETE(req: NextRequest) {
  const { searchParams } = new URL(req.url)

  // Check admin password
  const password = req.headers.get('x-admin-password')
  if (password !== ADMIN_PASSWORD) {
    return NextResponse.json(
      { error: 'Wrong password' },
      { status: 401 }
    )
  }

  // Clear ALL rankings
  if (searchParams.get('all') === 'true') {
    const { error } = await supabaseAdmin
      .from('rankings')
      .delete()
      .neq('id', 0)  // .neq means "not equal" — this matches every row

    if (error) {
      return NextResponse.json(
        { error: error.message },
        { status: 500 }
      )
    }

    return NextResponse.json({ success: true })
  }

  // Delete ONE specific ranking entry
  const id = searchParams.get('id')
  if (!id) {
    return NextResponse.json(
      { error: 'ID is required' },
      { status: 400 }
    )
  }

  const { error } = await supabaseAdmin
    .from('rankings')
    .delete()
    .eq('id', Number(id))

  if (error) {
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    )
  }

  return NextResponse.json({ success: true })
}
