'use client'

// React hooks
import { useState, useEffect, useCallback, useRef } from 'react'

// Supabase browser client
import { supabase } from '@/lib/supabase'

// TypeScript types
import type { Quiz, RankingEntry, ScoreSubmission } from '@/lib/types'

// Components
import Nav            from '@/components/Nav'
import HomeScreen     from '@/components/HomeScreen'
import CurriculumPage from '@/components/CurriculumPage'
import QuizScreen     from '@/components/QuizScreen'
import RankingScreen  from '@/components/RankingScreen'
import AdminScreen    from '@/components/AdminScreen'
import Toast, { type ToastHandle } from '@/components/Toast'
import Footer         from '@/components/Footer'

// All possible screens in the app
type Screen = 'home' | 'national' | 'cambridge' | 'quiz' | 'ranking' | 'admin'

export default function Page() {
  // ── State ──────────────────────────────────────────────
  const [screen,     setScreen]     = useState<Screen>('home')
  const [quizzes,    setQuizzes]    = useState<Quiz[]>([])
  const [rankings,   setRankings]   = useState<RankingEntry[]>([])
  const [activeQuiz, setActiveQuiz] = useState<Quiz | null>(null)
  const [fromCurr,   setFromCurr]   = useState<string>('home')
  const [loading,    setLoading]    = useState(true)
  const [adminMode,  setAdminMode]  = useState(false)
  const [adminPass,  setAdminPass]  = useState('')

  // Toast ref — lets trigger toasts from anywhere
const toastRef = useRef<ToastHandle>(null)
  const toast = (msg: string) => toastRef.current?.show(msg)

  // ── Load quizzes from Supabase ─────────────────────────
  const loadQuizzes = useCallback(async () => {
    const { data } = await supabase
      .from('quizzes')
      .select('*')
      .eq('is_active', true)
      .order('created_at', { ascending: true })

    if (data) setQuizzes(data)
    setLoading(false)
  }, [])

  // ── Load rankings from Supabase ────────────────────────
  const loadRankings = useCallback(async () => {
    const { data } = await supabase
      .from('rankings')
      .select('*')
      .order('pct',   { ascending: false })
      .order('score', { ascending: false })
      .limit(100)

    if (data) setRankings(data)
  }, [])

  // ── Run on first load ──────────────────────────────────
  useEffect(() => {
    loadQuizzes()
    loadRankings()
  }, [loadQuizzes, loadRankings])

  // Secret admin access — press Ctrl + Shift + A
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.shiftKey && e.key === 'A') {
        setScreen('admin')
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  // ── Realtime: auto-refresh rankings when new score saved ──
  useEffect(() => {
    const channel = supabase
      .channel('rankings-realtime')
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'rankings' },
        () => loadRankings()   // reload whenever a new row is inserted
      )
      .subscribe()

    // Cleanup when component unmounts
    return () => { supabase.removeChannel(channel) }
  }, [loadRankings])

  // ── Navigate to a screen ──────────────────────────────
  const navigate = (s: Screen) => {
    setScreen(s)
    if (s === 'ranking') loadRankings()
  }

  // ── Start a quiz ──────────────────────────────────────
  const startQuiz = (id: string) => {
    const quiz = quizzes.find(q => q.id === id)
    if (!quiz) return
    setFromCurr(quiz.curriculum)
    setActiveQuiz(quiz)
    setScreen('quiz')
  }

  // ── Save score after quiz ─────────────────────────────
  const saveScore = async (submission: ScoreSubmission) => {
    const res = await fetch('/api/rankings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        student_name: submission.name,
        avatar:       submission.avatar,
        score:        submission.score,
        total:        submission.total,
        pct:          submission.pct,
        quiz_id:      submission.quiz.id,
        quiz_title:   submission.quiz.title,
        curriculum:   submission.quiz.curriculum,
        unit:         submission.quiz.unit,
      }),
    })

    if (!res.ok) {
      toast('❌ Error saving score — try again')
      return
    }

    toast(`🎉 ${submission.name} scored ${submission.score}/${submission.total} (${submission.pct}%)!`)
    setActiveQuiz(null)
    setScreen('ranking')
    loadRankings()
  }

  // ── Admin: delete one ranking entry ───────────────────
  const deleteRanking = async (id: number) => {
    const res = await fetch(`/api/rankings?id=${id}`, {
      method:  'DELETE',
      headers: { 'x-admin-password': adminPass },
    })
    if (res.ok) { loadRankings(); toast('Entry removed.') }
    else toast('❌ Wrong password or error')
  }

  // ── Admin: clear all rankings ─────────────────────────
  const clearAllRankings = async () => {
    if (!confirm('Clear ALL rankings? This cannot be undone!')) return
    const res = await fetch('/api/rankings?all=true', {
      method:  'DELETE',
      headers: { 'x-admin-password': adminPass },
    })
    if (res.ok) { loadRankings(); toast('All rankings cleared.') }
  }

  // ── Admin: add new quiz ───────────────────────────────
  const addQuiz = async (formData: {
    title:      string
    curriculum: string
    unit:       string
    lesson:     string
    set_label:  string
    difficulty: string
    time_min:   number
    questions:  object[]
  }) => {
    const res = await fetch('/api/quizzes', {
      method:  'POST',
      headers: { 'Content-Type': 'application/json' },
      body:    JSON.stringify({ ...formData, adminPassword: adminPass }),
    })
    const json = await res.json()
    if (res.ok) {
      loadQuizzes()
      toast(`✅ "${formData.title}" added!`)
      return true
    }
    toast(`❌ ${json.error || 'Failed to save'}`)
    return false
  }

  // ── Admin: delete a quiz ──────────────────────────────
  const deleteQuiz = async (id: string) => {
    if (!confirm('Delete this quiz?')) return
    const res = await fetch(`/api/quizzes?id=${id}`, {
      method:  'DELETE',
      headers: { 'x-admin-password': adminPass },
    })
    if (res.ok) { loadQuizzes(); toast('Quiz deleted.') }
    else toast('❌ Wrong password or error')
  }

  // ── Loading state ─────────────────────────────────────
  if (loading) return (
    <div className="relative z-10">
      <Nav screen={screen} setScreen={navigate} />
      <div className="spinner" />
    </div>
  )

  // ── Render the correct screen ─────────────────────────
  return (
    <div className="relative z-10">
      <Nav screen={screen} setScreen={navigate} />

      {screen === 'home' && (
        <HomeScreen
          quizCount={quizzes.length}
          rankCount={rankings.length}
          setScreen={navigate}
        />
      )}

      {(screen === 'national' || screen === 'cambridge') && (
        <CurriculumPage
          curriculum={screen}
          quizzes={quizzes}
          onBack={() => navigate('home')}
          onStart={startQuiz}
        />
      )}

      {screen === 'quiz' && activeQuiz && (
        <QuizScreen
          quiz={activeQuiz}
          onExit={() => { setActiveQuiz(null); navigate(fromCurr as Screen) }}
          onSaveScore={saveScore}
        />
      )}

      {screen === 'ranking' && (
        <RankingScreen
          rankings={rankings}
          adminMode={adminMode}
          onDelete={deleteRanking}
        />
      )}

      {screen === 'admin' && (
        <AdminScreen
          quizzes={quizzes}
          adminPass={adminPass}
          setAdminPass={setAdminPass}
          onAddQuiz={addQuiz}
          onDeleteQuiz={deleteQuiz}
          onToggleAdminMode={() => {
            setAdminMode(p => !p)
            navigate('ranking')
            toast(!adminMode
              ? '🔓 Delete mode ON — red 🗑 buttons now visible'
              : '🔒 Delete mode OFF')
          }}
          onClearRankings={clearAllRankings}
        />
      )}
      <Footer />
      <Toast ref={toastRef} />
    </div>
  )
}
