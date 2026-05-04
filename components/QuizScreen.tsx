'use client'

import { useState, useEffect, useCallback } from 'react'
import type { Quiz, ScoreSubmission }        from '@/lib/types'

const LABELS  = ['A', 'B', 'C', 'D']
const AVATARS = [
  '🦁','🐯','🦊','🐺','🐼','🦝','🦄','🐲',
  '🦋','🦅','🦜','🦩','🐬','🦈','🐙','🦑',
  '🌺','🌟','🔥','⚡','🎯','🚀','💎','🏆',
]

interface Props {
  quiz:        Quiz
  onExit:      () => void
  onSaveScore: (s: ScoreSubmission) => void
}

export default function QuizScreen({ quiz, onExit, onSaveScore }: Props) {
  const questions = quiz.questions ?? []
  const total     = questions.length

  const [currentQ,  setCurrentQ]  = useState(0)
  const [answers,   setAnswers]   = useState<(number | null)[]>(
    () => new Array(total).fill(null)
  )
  const [secs,      setSecs]      = useState((quiz.time_min ?? 10) * 60)
  const [done,      setDone]      = useState(false)
  const [saving,    setSaving]    = useState(false)
  const [name,      setName]      = useState('')
  const [avatar,    setAvatar]    = useState(AVATARS[0])

  const score = answers.filter((a, i) => a === questions[i]?.answer).length
  const pct   = total > 0 ? Math.round((score / total) * 100) : 0

  /* ── countdown ── */
  useEffect(() => {
    if (done) return
    const t = setInterval(() => {
      setSecs(s => {
        if (s <= 1) { clearInterval(t); setDone(true); return 0 }
        return s - 1
      })
    }, 1000)
    return () => clearInterval(t)
  }, [done])

  /* ── pick answer ── */
  const pickAnswer = useCallback((idx: number) => {
    if (answers[currentQ] !== null) return
    const next = [...answers]
    next[currentQ] = idx
    setAnswers(next)
    if (currentQ === total - 1) setTimeout(() => setDone(true), 500)
  }, [currentQ, answers, total])

  /* ── save score ── */
  const handleSave = async () => {
    if (!name.trim()) { alert('Please enter your name!'); return }
    setSaving(true)
    await onSaveScore({ name: name.trim(), avatar, score, total, pct, quiz })
    setSaving(false)
  }

  /* ── timer display ── */
  const mins    = Math.floor(secs / 60)
  const seconds = secs % 60
  const timerColor = secs <= 30 ? '#ff5252' : secs <= 60 ? '#ffab00' : '#00d4ff'
  const timerAnim  = secs <= 30 ? 'blink 0.6s infinite' : 'none'

  /* ══════════════════════════════════════
     RESULT MODAL
  ══════════════════════════════════════ */
  if (done) {
    const deg = `${pct * 3.6}deg`
    return (
      /* Full screen overlay */
      <div style={{
        position:       'fixed',
        inset:          0,
        zIndex:         50,
        display:        'flex',
        alignItems:     'center',
        justifyContent: 'center',
        padding:        '20px',
        background:     'rgba(0,0,0,0.85)',
      }}>
        <div style={{
          background:   '#161c32',
          border:       '1px solid rgba(255,255,255,0.13)',
          borderRadius: '24px',
          padding:      '36px',
          width:        '100%',
          maxWidth:     '500px',
          maxHeight:    '90vh',
          overflowY:    'auto',
        }}>
          {/* Title */}
          <h2 style={{
            fontFamily:    "'Orbitron',monospace",
            fontSize:      '20px',
            fontWeight:    700,
            letterSpacing: '1px',
            marginBottom:  '6px',
          }}>
            Quiz Complete! 🎉
          </h2>
          <p style={{ fontSize:'13px', color:'#9ba3bf', marginBottom:'24px' }}>
            Save your score to the leaderboard
          </p>

          {/* Score ring */}
          <div style={{
            position:        'relative',
            width:           '110px',
            height:          '110px',
            borderRadius:    '50%',
            background:      `conic-gradient(#00d4ff ${deg}, #1c2440 0)`,
            margin:          '0 auto 16px',
            display:         'flex',
            alignItems:      'center',
            justifyContent:  'center',
          }}>
            <div style={{
              position:       'absolute',
              inset:          '8px',
              borderRadius:   '50%',
              background:     '#161c32',
              display:        'flex',
              flexDirection:  'column',
              alignItems:     'center',
              justifyContent: 'center',
            }}>
              <span style={{
                fontFamily:          "'Orbitron',monospace",
                fontWeight:          900,
                fontSize:            '20px',
                background:          'linear-gradient(135deg,#00d4ff,#a855f7)',
                WebkitBackgroundClip:'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip:      'text',
              }}>
                {score}/{total}
              </span>
              <span style={{ fontSize:'9px', color:'#6b7595', letterSpacing:'1px', marginTop:'2px' }}>
                CORRECT
              </span>
            </div>
          </div>

          {/* Performance badge */}
          <div style={{ textAlign:'center', marginBottom:'20px' }}>
            <span style={{
              display:      'inline-block',
              borderRadius: '20px',
              padding:      '6px 16px',
              fontSize:     '13px',
              fontWeight:   600,
              ...(pct >= 80
                ? { background:'rgba(0,230,118,0.12)', color:'#00e676', border:'1px solid rgba(0,230,118,0.25)' }
                : pct >= 50
                ? { background:'rgba(255,171,0,0.12)',  color:'#ffab00', border:'1px solid rgba(255,171,0,0.25)'  }
                : { background:'rgba(255,82,82,0.1)',   color:'#ff5252', border:'1px solid rgba(255,82,82,0.2)'   }),
            }}>
              {pct >= 80 ? '🔥 Excellent!' : pct >= 50 ? '👍 Good Job!' : '💪 Keep Practising!'}
            </span>
          </div>

          {/* Name input */}
          <input
            style={{
              width:        '100%',
              background:   '#121628',
              border:       '1px solid rgba(255,255,255,0.13)',
              borderRadius: '10px',
              padding:      '13px 16px',
              color:        '#dde3f0',
              fontSize:     '15px',
              fontFamily:   "'DM Sans',sans-serif",
              marginBottom: '16px',
              outline:      'none',
            }}
            placeholder="Your name or nickname"
            maxLength={24}
            value={name}
            onChange={e => setName(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleSave()}
            onFocus={e  => (e.target.style.borderColor = 'rgba(0,212,255,0.5)')}
            onBlur={e   => (e.target.style.borderColor = 'rgba(255,255,255,0.13)')}
          />

          {/* Avatar grid */}
          <div style={{
            display:             'grid',
            gridTemplateColumns: 'repeat(6,1fr)',
            gap:                 '8px',
            marginBottom:        '20px',
          }}>
            {AVATARS.map((av, i) => (
              <div key={i}
                onClick={() => setAvatar(av)}
                style={{
                  fontSize:     '24px',
                  borderRadius: '10px',
                  padding:      '7px 4px',
                  cursor:       'pointer',
                  textAlign:    'center',
                  transition:   'all 0.2s',
                  background:   av === avatar ? 'rgba(0,212,255,0.12)' : '#121628',
                  border:       av === avatar ? '2px solid #00d4ff' : '2px solid transparent',
                  transform:    av === avatar ? 'scale(1.08)' : 'scale(1)',
                }}>
                {av}
              </div>
            ))}
          </div>

          {/* Buttons */}
          <div style={{ display:'flex', gap:'10px' }}>
            <button
              onClick={handleSave}
              disabled={saving}
              style={{
                flex:         1,
                padding:      '13px',
                borderRadius: '10px',
                background:   'linear-gradient(135deg,#00a8cc,#7b2fff)',
                color:        '#fff',
                border:       'none',
                fontSize:     '14px',
                fontWeight:   600,
                cursor:       saving ? 'not-allowed' : 'pointer',
                opacity:      saving ? 0.5 : 1,
                fontFamily:   "'DM Sans',sans-serif",
              }}>
              {saving ? 'Saving…' : 'Save to Leaderboard 🚀'}
            </button>
            <button
              onClick={onExit}
              style={{
                padding:      '13px 20px',
                borderRadius: '10px',
                background:   'transparent',
                border:       '1px solid rgba(255,255,255,0.13)',
                color:        '#9ba3bf',
                fontSize:     '14px',
                cursor:       'pointer',
                fontFamily:   "'DM Sans',sans-serif",
              }}>
              Skip
            </button>
          </div>
        </div>
      </div>
    )
  }

  /* ══════════════════════════════════════
     QUIZ UI
  ══════════════════════════════════════ */
  const q        = questions[currentQ]
  const answered = answers[currentQ]

  return (
    /* Full screen — fixed so footer is hidden */
    <div style={{
      position:   'fixed',
      inset:      0,
      zIndex:     40,
      background: 'var(--bg)',
      display:    'flex',
      flexDirection: 'column',
      overflow:   'hidden',
    }}>

      {/* Dot grid */}
      <div style={{
        position:        'fixed',
        inset:           0,
        backgroundImage: 'radial-gradient(circle,rgba(0,212,255,.055) 1px,transparent 1px)',
        backgroundSize:  '32px 32px',
        pointerEvents:   'none',
        zIndex:          0,
      }} />

      {/* ── Sticky top bar ── */}
      <div style={{
        position:       'relative',
        zIndex:         10,
        flexShrink:     0,
        background:     'rgba(7,9,15,0.95)',
        backdropFilter: 'blur(20px)',
        borderBottom:   '1px solid rgba(255,255,255,0.07)',
        padding:        '12px 28px',
      }}>
        <div style={{
          maxWidth:       '720px',
          margin:         '0 auto',
          width:          '100%',
          display:        'flex',
          alignItems:     'center',
          justifyContent: 'space-between',
          gap:            '12px',
          flexWrap:       'wrap',
        }}>
          {/* Left: Exit + topic */}
          <div style={{ display:'flex', alignItems:'center', gap:'12px', flexWrap:'wrap' }}>
            <button
              onClick={onExit}
              style={{
                display:      'inline-flex',
                alignItems:   'center',
                gap:          '6px',
                padding:      '7px 14px',
                borderRadius: '8px',
                fontSize:     '13px',
                fontWeight:   500,
                fontFamily:   "'DM Sans',sans-serif",
                cursor:       'pointer',
                background:   'transparent',
                border:       '1px solid rgba(255,255,255,0.13)',
                color:        '#9ba3bf',
                transition:   'all 0.2s',
                flexShrink:   0,
              }}
              onMouseEnter={e => {
                e.currentTarget.style.color       = '#dde3f0'
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.25)'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.color       = '#9ba3bf'
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.13)'
              }}
            >
              ← Exit
            </button>

            {/* Topic tag */}
            <div style={{
              padding:       '5px 14px',
              borderRadius:  '6px',
              fontSize:      '11px',
              fontWeight:    700,
              fontFamily:    "'Rajdhani',sans-serif",
              letterSpacing: '2px',
              textTransform: 'uppercase',
              color:         '#00d4ff',
              background:    'rgba(0,212,255,0.08)',
              border:        '1px solid rgba(0,212,255,0.2)',
            }}>
              {quiz.lesson || quiz.title}
            </div>
          </div>

          {/* Right: Timer */}
          <div style={{
            display:      'flex',
            alignItems:   'center',
            gap:          '8px',
            padding:      '8px 18px',
            borderRadius: '12px',
            background:   '#161c32',
            border:       `1px solid ${timerColor}40`,
            flexShrink:   0,
          }}>
            <span style={{ fontSize:'15px' }}>⏱</span>
            <span style={{
              fontFamily: "'Orbitron',monospace",
              fontWeight: 700,
              fontSize:   '18px',
              color:      timerColor,
              minWidth:   '52px',
              textAlign:  'center',
              animation:  timerAnim,
            }}>
              {mins}:{String(seconds).padStart(2, '0')}
            </span>
          </div>
        </div>
      </div>

      {/* ── Progress bar strip (full width, thin) ── */}
      <div style={{
        flexShrink: 0,
        height:     '3px',
        background: '#1c2440',
        position:   'relative',
        zIndex:     5,
      }}>
        <div style={{
          position:   'absolute',
          top:        0, left:0,
          height:     '100%',
          background: 'linear-gradient(90deg,#00d4ff,#a855f7)',
          width:      `${((currentQ + 1) / total) * 100}%`,
          transition: 'width 0.5s cubic-bezier(0.25,0.46,0.45,0.94)',
        }} />
      </div>

      {/* ── Scrollable content area ── */}
      <div style={{
        flex:      1,
        overflowY: 'auto',
        position:  'relative',
        zIndex:    1,
      }}>
        <div style={{
          maxWidth:  '720px',
          margin:    '0 auto',
          padding:   '20px 24px 24px',
          width:     '100%',
          boxSizing: 'border-box',
        }}>

          {/* Progress info row */}
          <div style={{
            display:        'flex',
            justifyContent: 'space-between',
            fontSize:       '12px',
            color:          '#6b7595',
            marginBottom:   '16px',
          }}>
            <span>Question {currentQ + 1} of {total}</span>
            <span>Score: {score}</span>
          </div>

          {/* ── Question card ── */}
          <div style={{
            background:   '#161c32',
            border:       '1px solid rgba(255,255,255,0.07)',
            borderRadius: '18px',
            padding:      '22px 24px',
            marginBottom: '14px',
            width:        '100%',
            boxSizing:    'border-box',
          }}>
            {/* Q number label */}
            <div style={{
              fontFamily:    "'Rajdhani',sans-serif",
              fontWeight:    700,
              fontSize:      '10px',
              letterSpacing: '3px',
              textTransform: 'uppercase',
              color:         '#6b7595',
              marginBottom:  '10px',
            }}>
              QUESTION {currentQ + 1}
            </div>

            {/* Question text */}
            <div style={{
              fontSize:     '16px',
              fontWeight:   500,
              lineHeight:   '1.6',
              marginBottom: '20px',
              color:        '#dde3f0',
            }}>
              {q.q}
            </div>

            {/* Options */}
            <div style={{ display:'flex', flexDirection:'column', gap:'8px', width:'100%' }}>
              {q.options.map((opt, i) => {
                const isAnswered = answered !== null
                const isCorrect  = i === q.answer
                const isWrong    = i === answered && i !== q.answer

                let bg     = '#121628'
                let border = 'rgba(255,255,255,0.07)'

                if (isAnswered) {
                  if (isCorrect) { bg = 'rgba(0,230,118,0.08)';  border = '#00e676' }
                  if (isWrong)   { bg = 'rgba(255,82,82,0.08)';  border = '#ff5252' }
                }

                return (
                  <button
                    key={i}
                    onClick={() => pickAnswer(i)}
                    disabled={isAnswered}
                    style={{
                      display:      'flex',
                      alignItems:   'center',
                      gap:          '12px',
                      width:        '100%',
                      padding:      '12px 16px',
                      borderRadius: '10px',
                      border:       `1.5px solid ${border}`,
                      background:   bg,
                      color:        '#dde3f0',
                      fontSize:     '14px',
                      fontFamily:   "'DM Sans',sans-serif",
                      cursor:       isAnswered ? 'default' : 'pointer',
                      textAlign:    'left',
                      transition:   'all 0.2s',
                      boxSizing:    'border-box',
                    }}
                    onMouseEnter={e => {
                      if (!isAnswered)
                        e.currentTarget.style.borderColor = 'rgba(0,212,255,0.5)'
                    }}
                    onMouseLeave={e => {
                      if (!isAnswered)
                        e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)'
                    }}
                  >
                    {/* Letter badge */}
                    <div style={{
                      width:          '30px',
                      height:         '30px',
                      borderRadius:   '8px',
                      flexShrink:     0,
                      display:        'flex',
                      alignItems:     'center',
                      justifyContent: 'center',
                      fontFamily:     "'Orbitron',monospace",
                      fontWeight:     700,
                      fontSize:       '11px',
                      background:     isAnswered && isCorrect
                        ? 'rgba(0,230,118,0.2)'
                        : isAnswered && isWrong
                        ? 'rgba(255,82,82,0.2)'
                        : '#1c2440',
                      color: isAnswered && isCorrect
                        ? '#00e676'
                        : isAnswered && isWrong
                        ? '#ff5252'
                        : '#9ba3bf',
                    }}>
                      {LABELS[i]}
                    </div>
                    <span style={{ flex:1 }}>{opt}</span>
                  </button>
                )
              })}
            </div>

            {/* Explanation */}
            {answered !== null && q.explanation && (
              <div style={{
                marginTop:   '14px',
                display:     'flex',
                gap:         '10px',
                alignItems:  'flex-start',
                background:  '#0d1020',
                border:      '1px solid rgba(0,212,255,0.15)',
                borderRadius:'10px',
                padding:     '12px 14px',
                fontSize:    '13px',
                color:       '#9ba3bf',
                lineHeight:  '1.6',
              }}>
                <span style={{ fontSize:'15px', flexShrink:0, marginTop:'1px' }}>💡</span>
                <span>{q.explanation}</span>
              </div>
            )}
          </div>

          {/* ── Nav buttons ── */}
          <div style={{
            display:        'flex',
            justifyContent: 'space-between',
            gap:            '12px',
            width:          '100%',
          }}>
            <button
              onClick={() => currentQ > 0 && setCurrentQ(currentQ - 1)}
              style={{
                padding:      '11px 22px',
                borderRadius: '10px',
                background:   'transparent',
                border:       '1px solid rgba(255,255,255,0.13)',
                color:        '#9ba3bf',
                fontSize:     '14px',
                fontWeight:   500,
                cursor:       currentQ === 0 ? 'not-allowed' : 'pointer',
                opacity:      currentQ === 0 ? 0.3 : 1,
                fontFamily:   "'DM Sans',sans-serif",
              }}
            >
              ← Prev
            </button>

            <button
              onClick={() => currentQ < total - 1
                ? setCurrentQ(currentQ + 1)
                : setDone(true)
              }
              style={{
                padding:      '11px 32px',
                borderRadius: '10px',
                background:   'linear-gradient(135deg,#00a8cc,#7b2fff)',
                color:        '#fff',
                border:       'none',
                fontSize:     '14px',
                fontWeight:   600,
                cursor:       'pointer',
                fontFamily:   "'DM Sans',sans-serif",
                boxShadow:    '0 4px 20px rgba(0,212,255,0.2)',
                transition:   'all 0.2s',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.transform = 'translateY(-1px)'
                e.currentTarget.style.boxShadow = '0 6px 24px rgba(0,212,255,0.35)'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = 'translateY(0)'
                e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,212,255,0.2)'
              }}
            >
              {currentQ === total - 1 ? 'Finish 🎉' : 'Next →'}
            </button>
          </div>

        </div>
      </div>
    </div>
  )
 }