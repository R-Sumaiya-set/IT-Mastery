'use client'

import { useState }   from 'react'
import type { Quiz }  from '@/lib/types'

interface Props {
  quizzes:           Quiz[]
  adminPass:         string
  setAdminPass:      (p: string) => void
  onAddQuiz:         (data: {
    title:      string
    curriculum: string
    unit:       string
    lesson:     string
    set_label:  string
    difficulty: string
    time_min:   number
    questions:  object[]
  }) => Promise<boolean>
  onDeleteQuiz:      (id: string) => void
  onToggleAdminMode: () => void
  onClearRankings:   () => void
}

export default function AdminScreen({
  quizzes, adminPass, setAdminPass,
  onAddQuiz, onDeleteQuiz,
  onToggleAdminMode, onClearRankings,
}: Props) {
  const [authed,    setAuthed]    = useState(false)
  const [passInput, setPassInput] = useState('')
  const [passErr,   setPassErr]   = useState(false)
  const [adding,    setAdding]    = useState(false)
  const [jsonErr,   setJsonErr]   = useState('')

  // Form fields
  const [title,    setTitle]    = useState('')
  const [curr,     setCurr]     = useState('national')
  const [unit,     setUnit]     = useState('')
  const [lesson,   setLesson]   = useState('')
  const [setLabel, setSetLabel] = useState('Set A')
  const [diff,     setDiff]     = useState('Medium')
  const [timeMin,  setTimeMin]  = useState(10)
  const [qJson,    setQJson]    = useState('')

  // ── Login ──
  const handleLogin = async () => {
    const res = await fetch('/api/quizzes', {
      method:  'POST',
      headers: { 'Content-Type': 'application/json' },
      body:    JSON.stringify({
        adminPassword: passInput,
        title: '__test__',
        curriculum: 'national',
        questions: [],
      }),
    })
    // 400 = bad request but password accepted, 401 = wrong password
    if (res.status === 400 || res.status === 201) {
      setAdminPass(passInput)
      setAuthed(true)
    } else {
      setPassErr(true)
      setTimeout(() => setPassErr(false), 2000)
    }
  }

  // ── Add quiz ──
  const handleAddQuiz = async () => {
    setJsonErr('')
    if (!title.trim()) { setJsonErr('Please enter a quiz title.'); return }
    let questions
    try {
      const clean = qJson.replace(/```json|```/g, '').trim()
      questions = JSON.parse(clean)
      if (!Array.isArray(questions) || !questions[0]?.q) throw new Error()
    } catch {
      setJsonErr('Invalid JSON. Make sure it is a valid array of question objects.')
      return
    }
    setAdding(true)
    const ok = await onAddQuiz({
      title:      title || `${lesson} — ${setLabel}`,
      curriculum: curr,
      unit:       unit     || 'General',
      lesson:     lesson   || title,
      set_label:  setLabel || 'Set A',
      difficulty: diff,
      time_min:   Number(timeMin),
      questions,
    })
    if (ok) {
      setTitle('')
      setLesson('')
      setSetLabel('Set A')
      setQJson('')
      setJsonErr('')
    }
    setAdding(false)
  }

  // ════════════════════════════════
  // LOGIN SCREEN
  // ════════════════════════════════
  if (!authed) return (
    <div className="relative z-10 flex items-center justify-center min-h-[calc(100vh-65px)] p-5">
      <div className="rounded-3xl p-10 w-full max-w-sm text-center"
        style={{
          background: '#161c32',
          border:     '1px solid rgba(255,255,255,0.13)',
        }}>
        <div className="text-5xl mb-4">🔐</div>
        <h2 className="font-bold mb-2"
          style={{ fontFamily:"'Orbitron',monospace", fontSize:20, letterSpacing:1 }}>
          Admin Access
        </h2>
        <p className="text-sm mb-6" style={{ color:'#9ba3bf' }}>
          Enter your admin password to continue
        </p>

        <input
          type="password"
          className="w-full rounded-xl px-4 py-3 text-base mb-3 outline-none"
          style={{
            background:  '#121628',
            border:      `1px solid ${passErr ? 'rgba(255,82,82,0.5)' : 'rgba(255,255,255,0.13)'}`,
            color:       '#dde3f0',
            fontFamily:  "'DM Sans',sans-serif",
          }}
          placeholder="Password"
          value={passInput}
          onChange={e => setPassInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleLogin()}
          onFocus={e  => (e.target.style.borderColor = 'rgba(0,212,255,0.5)')}
          onBlur={e   => (e.target.style.borderColor = passErr
            ? 'rgba(255,82,82,0.5)' : 'rgba(255,255,255,0.13)')}
        />

        {passErr && (
          <p className="text-xs mb-3" style={{ color:'#ff5252' }}>❌ Wrong password</p>
        )}

        <button
          onClick={handleLogin}
          className="w-full py-3 rounded-xl font-semibold text-sm text-white"
          style={{
            background: 'linear-gradient(135deg,#00a8cc,#7b2fff)',
            border:     'none',
            cursor:     'pointer',
            fontFamily: "'DM Sans',sans-serif",
          }}>
          Login →
        </button>

        <p className="text-xs mt-4" style={{ color:'#6b7595' }}>
          Password is set in{' '}
          <code style={{
            background: 'rgba(0,212,255,0.1)',
            color: '#00d4ff', padding: '2px 5px', borderRadius: '4px',
          }}>.env.local</code>
        </p>
      </div>
    </div>
  )

  // ════════════════════════════════
  // ADMIN PANEL
  // ════════════════════════════════
  const sectionStyle = {
    background: '#161c32',
    border:     '1px solid rgba(255,255,255,0.07)',
    borderRadius: '16px',
    padding:    '24px',
    marginBottom: '20px',
  }
  const inputStyle = {
    width:       '100%',
    background:  '#121628',
    border:      '1px solid rgba(255,255,255,0.13)',
    borderRadius: '10px',
    padding:     '11px 14px',
    color:       '#dde3f0',
    fontSize:    '14px',
    fontFamily:  "'DM Sans',sans-serif",
    outline:     'none',
  }
  const labelStyle = {
    fontSize:     '12px',
    color:        '#9ba3bf',
    fontWeight:   500,
    marginBottom: '5px',
    display:      'block' as const,
  }

  return (
    <div className="relative z-10">
      <div className="max-w-3xl mx-auto px-6 py-8 pb-20">

        <h2 className="font-bold mb-7"
          style={{ fontFamily:"'Orbitron',monospace", fontSize:20, letterSpacing:1 }}>
          ⚙ Admin Panel
        </h2>

        {/* ── ADD QUIZ ── */}
        <div style={sectionStyle}>
          <h3 className="font-bold uppercase tracking-widest mb-5"
            style={{ fontFamily:"'Rajdhani',sans-serif", fontSize:13, letterSpacing:'2.5px', color:'#00d4ff' }}>
            ➕ Add New Quiz
          </h3>

          {/* Title */}
          <div className="mb-3.5">
            <label style={labelStyle}>Quiz / Lesson Title *</label>
            <input style={inputStyle} placeholder="e.g. Binary Number Systems"
              value={title} onChange={e => setTitle(e.target.value)}
              onFocus={e  => (e.target.style.borderColor = 'rgba(0,212,255,0.5)')}
              onBlur={e   => (e.target.style.borderColor = 'rgba(255,255,255,0.13)')}
            />
          </div>

          {/* Row 1: Curriculum + Difficulty */}
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'12px', marginBottom:'14px' }}>
            <div>
              <label style={labelStyle}>Curriculum *</label>
              <select style={inputStyle} value={curr} onChange={e => setCurr(e.target.value)}>
                <option value="national">National (O/L ICT)</option>
                <option value="cambridge">Cambridge</option>
              </select>
            </div>
            <div>
              <label style={labelStyle}>Difficulty</label>
              <select style={inputStyle} value={diff} onChange={e => setDiff(e.target.value)}>
                <option>Easy</option>
                <option>Medium</option>
                <option>Hard</option>
              </select>
            </div>
          </div>

          {/* Row 2: Unit */}
          <div style={{ marginBottom:'14px' }}>
            <label style={labelStyle}>
              Unit / Chapter *
              <span style={{ color:'#6b7595', fontWeight:400, marginLeft:'8px' }}>
                (keep identical for same unit — e.g. "Unit 1 — Data Representation")
              </span>
            </label>
            <input style={inputStyle}
              placeholder="e.g. Unit 1 — Data Representation"
              value={unit} onChange={e => setUnit(e.target.value)}
              onFocus={e  => (e.target.style.borderColor = 'rgba(0,212,255,0.5)')}
              onBlur={e   => (e.target.style.borderColor = 'rgba(255,255,255,0.13)')}
            />
          </div>

          {/* Row 3: Lesson + Set Label */}
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'12px', marginBottom:'14px' }}>
            <div>
              <label style={labelStyle}>
                Lesson Name *
                <span style={{ color:'#6b7595', fontWeight:400, marginLeft:'8px' }}>
                  (same lesson = multiple sets)
                </span>
              </label>
              <input style={inputStyle}
                placeholder="e.g. Binary & Number Systems"
                value={lesson} onChange={e => setLesson(e.target.value)}
                onFocus={e  => (e.target.style.borderColor = 'rgba(0,212,255,0.5)')}
                onBlur={e   => (e.target.style.borderColor = 'rgba(255,255,255,0.13)')}
              />
            </div>
            <div>
              <label style={labelStyle}>
                Set Label
                <span style={{ color:'#6b7595', fontWeight:400, marginLeft:'8px' }}>
                  (A, B, C or Practice 1, 2...)
                </span>
              </label>
              <input style={inputStyle}
                placeholder="e.g. Set A"
                value={setLabel} onChange={e => setSetLabel(e.target.value)}
                onFocus={e  => (e.target.style.borderColor = 'rgba(0,212,255,0.5)')}
                onBlur={e   => (e.target.style.borderColor = 'rgba(255,255,255,0.13)')}
              />
            </div>
          </div>

          {/* Time */}
          <div className="mb-3.5" style={{ maxWidth: '160px' }}>
            <label style={labelStyle}>Time Limit (minutes)</label>
            <input type="number" style={inputStyle} min={1} max={60}
              value={timeMin} onChange={e => setTimeMin(Number(e.target.value))}
              onFocus={e  => (e.target.style.borderColor = 'rgba(0,212,255,0.5)')}
              onBlur={e   => (e.target.style.borderColor = 'rgba(255,255,255,0.13)')}
            />
          </div>

          {/* Questions JSON */}
          <div className="mb-4">
            <label style={labelStyle}>Questions JSON *</label>
            <textarea
              rows={10}
              style={{ ...inputStyle, resize: 'vertical' }}
              placeholder={`[\n  {\n    "q": "What is the decimal value of binary 1010?",\n    "options": ["8","10","12","14"],\n    "answer": 1,\n    "explanation": "1x8 + 0x4 + 1x2 + 0x1 = 10"\n  }\n]`}
              value={qJson}
              onChange={e => setQJson(e.target.value)}
              onFocus={e  => (e.target.style.borderColor = 'rgba(0,212,255,0.5)')}
              onBlur={e   => (e.target.style.borderColor = 'rgba(255,255,255,0.13)')}
            />
            <p className="text-xs mt-1.5" style={{ color:'#6b7595' }}>
              answer index: 0 = A, 1 = B, 2 = C, 3 = D
            </p>
            {jsonErr && (
              <p className="text-xs mt-1" style={{ color:'#ff5252' }}>{jsonErr}</p>
            )}
          </div>

          <button
            onClick={handleAddQuiz}
            disabled={adding}
            className="py-3 px-7 rounded-xl font-semibold text-sm text-white transition-all duration-200"
            style={{
              background: 'linear-gradient(135deg,#00a8cc,#7b2fff)',
              border:     'none',
              cursor:     adding ? 'not-allowed' : 'pointer',
              opacity:    adding ? 0.5 : 1,
              fontFamily: "'DM Sans',sans-serif",
            }}>
            {adding ? 'Saving…' : 'Save Quiz ✓'}
          </button>

          {/* AI Prompt helper */}
          <div className="mt-5 rounded-xl p-4"
            style={{ background:'#0d1020', border:'1px solid rgba(0,212,255,0.15)' }}>
            <div className="text-xs font-semibold mb-2" style={{ color:'#00d4ff' }}>
              💡 Daily Quiz Prompt — paste into Claude or ChatGPT
            </div>
            <div className="text-xs leading-relaxed"
              style={{ color:'#9ba3bf', fontFamily:'monospace', whiteSpace:'pre-wrap' }}>
              {`Generate 10 MCQ questions on [TOPIC] for Sri Lankan A/L ICT students.\nReturn ONLY a JSON array, no extra text:\n[{\n  "q":"question",\n  "options":["A","B","C","D"],\n  "answer":0,\n  "explanation":"why"\n}]`}
            </div>
          </div>
        </div>

        {/* ── QUIZ LIST ── */}
        <div style={sectionStyle}>
          <h3 className="font-bold uppercase tracking-widest mb-5"
            style={{ fontFamily:"'Rajdhani',sans-serif", fontSize:13, letterSpacing:'2.5px', color:'#00d4ff' }}>
            📋 All Quizzes ({quizzes.length})
          </h3>
          <div className="flex flex-col gap-2">
            {quizzes.length === 0
              ? <p className="text-sm" style={{ color:'#6b7595' }}>No quizzes yet.</p>
              : quizzes.map(q => (
                <div key={q.id}
                  className="flex items-center justify-between rounded-xl px-4 py-3 gap-3 flex-wrap"
                  style={{ background:'#121628', border:'1px solid rgba(255,255,255,0.07)' }}>
                  <div>
                    <div className="font-semibold text-sm">{q.title}</div>
                    <div className="text-xs mt-0.5" style={{ color:'#6b7595' }}>
                      {q.curriculum === 'national' ? '🇱🇰 National' : '🎓 Cambridge'}
                      {' · '}{q.unit}{' · '}{q.difficulty}
                      {' · '}{q.questions?.length ?? 0} Qs{' · '}{q.time_min}m
                    </div>
                  </div>
                  <button
                    onClick={() => onDeleteQuiz(q.id)}
                    className="text-xs px-3 py-1.5 rounded-lg transition-all duration-200"
                    style={{
                      background: 'rgba(255,82,82,0.08)',
                      border:     '1px solid rgba(255,82,82,0.25)',
                      color:      '#ff5252',
                      cursor:     'pointer',
                      fontFamily: "'DM Sans',sans-serif",
                    }}>
                    Delete
                  </button>
                </div>
              ))
            }
          </div>
        </div>

        {/* ── RANKING CONTROLS ── */}
        <div style={sectionStyle}>
          <h3 className="font-bold uppercase tracking-widest mb-4"
            style={{ fontFamily:"'Rajdhani',sans-serif", fontSize:13, letterSpacing:'2.5px', color:'#00d4ff' }}>
            🏆 Ranking Controls
          </h3>
          <p className="text-sm mb-4" style={{ color:'#9ba3bf' }}>
            Toggle delete mode to show remove buttons on the Rankings page.
          </p>
          <div className="flex gap-3 flex-wrap">
            <button
              onClick={onToggleAdminMode}
              className="py-2.5 px-5 rounded-xl font-semibold text-sm text-white"
              style={{
                background: 'linear-gradient(135deg,#00a8cc,#7b2fff)',
                border:     'none',
                cursor:     'pointer',
                fontFamily: "'DM Sans',sans-serif",
              }}>
              🗑 Toggle Delete Mode on Rankings
            </button>
            <button
              onClick={onClearRankings}
              className="py-2.5 px-5 rounded-xl text-sm transition-all duration-200"
              style={{
                background: 'rgba(255,82,82,0.08)',
                border:     '1px solid rgba(255,82,82,0.25)',
                color:      '#ff5252',
                cursor:     'pointer',
                fontFamily: "'DM Sans',sans-serif",
              }}>
              Clear All Rankings
            </button>
          </div>
        </div>

        {/* Logout */}
        <button
          onClick={() => { setAuthed(false); setPassInput('') }}
          className="text-sm px-5 py-2.5 rounded-xl transition-all duration-200"
          style={{
            background:  'transparent',
            border:      '1px solid rgba(255,255,255,0.13)',
            color:       '#9ba3bf',
            cursor:      'pointer',
            fontFamily:  "'DM Sans',sans-serif",
          }}>
          🔒 Logout
        </button>

      </div>
    </div>
  )
}
