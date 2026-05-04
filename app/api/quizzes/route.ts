import { supabaseAdmin } from '@/lib/supabaseAdmin'
import { NextRequest, NextResponse } from 'next/server'

// Your admin password from .env.local
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD!

// ─────────────────────────────────────────────────────────
// GET /api/quizzes
// Public — any student can call this to load all quizzes
// ─────────────────────────────────────────────────────────
export async function GET() {
  const { data, error } = await supabaseAdmin
    .from('quizzes')
    .select('*')
    .eq('is_active', true)
    .order('created_at', { ascending: true })

  if (error) {
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    )
  }

  return NextResponse.json(data)
}

// ─────────────────────────────────────────────────────────
// POST /api/quizzes
// Admin only — add a new quiz
// Body: { adminPassword, title, curriculum, unit,
//         difficulty, time_min, questions }
// ─────────────────────────────────────────────────────────
export async function POST(req: NextRequest) {
  const body = await req.json()

  const {
    adminPassword,
    title,
    curriculum,
    unit,
    lesson,
    set_label,
    difficulty,
    time_min,
    questions,
  } = body

  // Check admin password first
  if (adminPassword !== ADMIN_PASSWORD) {
    return NextResponse.json(
      { error: 'Wrong password' },
      { status: 401 }
    )
  }

  // Make sure required fields exist
  if (!title || !curriculum || !questions?.length) {
    return NextResponse.json(
      { error: 'Title, curriculum and questions are required' },
      { status: 400 }
    )
  }

 const { data, error } = await supabaseAdmin
    .from('quizzes')
    .insert({
      title:      title || `${lesson} — ${set_label}`,
      curriculum,
      unit:       unit      || 'General',
      lesson:     lesson    || title,
      set_label:  set_label || 'Set A',
      difficulty: difficulty || 'Medium',
      time_min:   Number(time_min) || 10,
      questions,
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
// DELETE /api/quizzes?id=xxx
// Admin only — soft delete (sets is_active to false)
// We never truly delete — just hide it
// ─────────────────────────────────────────────────────────
export async function DELETE(req: NextRequest) {
  // Get the quiz id from the URL: /api/quizzes?id=n1
  const { searchParams } = new URL(req.url)
  const id = searchParams.get('id')

  // Check admin password from request header
  const password = req.headers.get('x-admin-password')
  if (password !== ADMIN_PASSWORD) {
    return NextResponse.json(
      { error: 'Wrong password' },
      { status: 401 }
    )
  }

  if (!id) {
    return NextResponse.json(
      { error: 'Quiz ID is required' },
      { status: 400 }
    )
  }

  // Soft delete — set is_active to false instead of deleting
  // This means you can always recover quizzes if needed
  const { error } = await supabaseAdmin
    .from('quizzes')
    .update({ is_active: false })
    .eq('id', id)

  if (error) {
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    )
  }

  return NextResponse.json({ success: true })
}