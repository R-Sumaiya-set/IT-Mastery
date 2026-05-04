'use client'

import type { Quiz } from '@/lib/types'

interface Props {
  curriculum: 'national' | 'cambridge'
  quizzes:    Quiz[]
  onBack:     () => void
  onStart:    (id: string) => void
}

const DIFF_STYLES: Record<string, React.CSSProperties> = {
  Easy:   { background:'rgba(0,230,118,0.1)', color:'#00e676', border:'1px solid rgba(0,230,118,0.25)' },
  Medium: { background:'rgba(255,171,0,0.1)', color:'#ffab00', border:'1px solid rgba(255,171,0,0.25)' },
  Hard:   { background:'rgba(255,82,82,0.1)', color:'#ff5252', border:'1px solid rgba(255,82,82,0.25)' },
}

const SET_COLORS = ['#00d4ff','#a855f7','#00e676','#ffab00','#ff5252','#f472b6']

export default function CurriculumPage({ curriculum, quizzes, onBack, onStart }: Props) {
  const isNat  = curriculum === 'national'
  const accent = isNat ? '#00d4ff' : '#a855f7'

  // Step 1 — filter by curriculum
  const filtered = quizzes.filter(q => q.curriculum === curriculum)

  // Step 2 — group by unit
  const unitMap: Record<string, Quiz[]> = {}
  filtered.forEach(q => {
    const u = q.unit || 'General'
    if (!unitMap[u]) unitMap[u] = []
    unitMap[u].push(q)
  })

  // Step 3 — inside each unit, group by lesson
  const buildLessonMap = (unitQuizzes: Quiz[]) => {
    const lessonMap: Record<string, Quiz[]> = {}
    unitQuizzes.forEach(q => {
      const l = q.lesson || q.title
      if (!lessonMap[l]) lessonMap[l] = []
      lessonMap[l].push(q)
    })
    return lessonMap
  }

  return (
    <div style={{ position:'relative', zIndex:10 }}>
      <div style={{
        maxWidth: '960px',
        margin:   '0 auto',
        padding:  '36px 24px 80px',
        width:    '100%',
      }}>

        {/* ── Back button ── */}
        <button
          onClick={onBack}
          style={{
            display:     'inline-flex',
            alignItems:  'center',
            gap:         '6px',
            padding:     '8px 16px',
            borderRadius:'8px',
            fontSize:    '13px',
            fontWeight:  500,
            fontFamily:  "'DM Sans',sans-serif",
            cursor:      'pointer',
            marginBottom:'28px',
            background:  'transparent',
            border:      '1px solid rgba(255,255,255,0.13)',
            color:       '#9ba3bf',
            transition:  'all 0.2s',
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
          ← Back
        </button>

        {/* ── Page title ── */}
        <div style={{ display:'flex', alignItems:'center', gap:'14px', marginBottom:'8px' }}>
          <span style={{ fontSize:'32px' }}>{isNat ? '🌐' : '🎓'}</span>
          <h1 style={{
            fontFamily:    "'Orbitron',monospace",
            fontWeight:    700,
            fontSize:      'clamp(18px,3vw,26px)',
            letterSpacing: '1px',
            color:         accent,
          }}>
            {isNat ? 'National O/L ICT' : 'Cambridge IT'}
          </h1>
        </div>
        <p style={{ fontSize:'14px', color:'#9ba3bf', marginBottom:'40px' }}>
          {isNat
            ? 'Sri Lanka Dept. of Examinations — choose a lesson and set to start'
            : 'Cambridge IGCSE — choose a lesson and set to start'}
        </p>

        {/* ── Units ── */}
        {Object.keys(unitMap).length === 0 ? (
          <div style={{ textAlign:'center', padding:'60px 20px', color:'#6b7595' }}>
            <div style={{ fontSize:'48px', marginBottom:'12px' }}>📚</div>
            <p>No quizzes yet — check back soon!</p>
          </div>
        ) : (
          Object.entries(unitMap).map(([unit, unitQuizzes], unitIndex) => {
            const lessonMap = buildLessonMap(unitQuizzes)
            return (
              <div key={unit} style={{ marginBottom:'44px' }}>

                {/* Unit header */}
                <div style={{
                  display:      'flex',
                  alignItems:   'center',
                  gap:          '12px',
                  marginBottom: '20px',
                }}>
                  {/* Unit number badge */}
                  <div style={{
                    flexShrink:     0,
                    width:          '32px',
                    height:         '32px',
                    borderRadius:   '50%',
                    display:        'flex',
                    alignItems:     'center',
                    justifyContent: 'center',
                    background:     isNat
                      ? 'linear-gradient(135deg,rgba(0,212,255,0.2),rgba(0,212,255,0.05))'
                      : 'linear-gradient(135deg,rgba(168,85,247,0.2),rgba(168,85,247,0.05))',
                    border:         `1px solid ${isNat ? 'rgba(0,212,255,0.3)' : 'rgba(168,85,247,0.3)'}`,
                    fontFamily:     "'Orbitron',monospace",
                    fontWeight:     700,
                    fontSize:       '12px',
                    color:          accent,
                  }}>
                    {unitIndex + 1}
                  </div>

                  <div style={{ flex:1 }}>
                    <div style={{
                      fontFamily:    "'Rajdhani',sans-serif",
                      fontWeight:    700,
                      fontSize:      '13px',
                      letterSpacing: '2px',
                      textTransform: 'uppercase',
                      color:         '#dde3f0',
                    }}>
                      {unit}
                    </div>
                  </div>

                  {/* Divider line */}
                  <div style={{
                    flex:       1,
                    height:     '1px',
                    background: `linear-gradient(90deg,${isNat
                      ? 'rgba(0,212,255,0.3)'
                      : 'rgba(168,85,247,0.3)'},transparent)`,
                  }} />

                  {/* Total count */}
                  <span style={{
                    fontSize:      '11px',
                    fontWeight:    700,
                    color:         accent,
                    background:    isNat
                      ? 'rgba(0,212,255,0.08)'
                      : 'rgba(168,85,247,0.08)',
                    border:        `1px solid ${isNat
                      ? 'rgba(0,212,255,0.2)'
                      : 'rgba(168,85,247,0.2)'}`,
                    borderRadius:  '20px',
                    padding:       '3px 12px',
                    fontFamily:    "'Rajdhani',sans-serif",
                    whiteSpace:    'nowrap',
                  }}>
                    {unitQuizzes.length} {unitQuizzes.length === 1 ? 'quiz' : 'quizzes'}
                  </span>
                </div>

                {/* ── Lessons inside this unit ── */}
                <div style={{ paddingLeft:'0px' }}>
                  {Object.entries(lessonMap).map(([lesson, sets], lessonIndex) => (
                    <div key={lesson} style={{ marginBottom:'24px' }}>

                      {/* Lesson label */}
                      <div style={{
                        display:     'flex',
                        alignItems:  'center',
                        gap:         '10px',
                        marginBottom:'12px',
                        paddingLeft: '8px',
                      }}>
                        <div style={{
                          width:        '4px',
                          height:       '16px',
                          borderRadius: '2px',
                          background:   accent,
                          flexShrink:   0,
                          opacity:      0.7,
                        }} />
                        <span style={{
                          fontFamily: "'DM Sans',sans-serif",
                          fontWeight: 600,
                          fontSize:   '14px',
                          color:      '#dde3f0',
                        }}>
                          Lesson {lessonIndex + 1} — {lesson}
                        </span>
                        <span style={{
                          fontSize:     '11px',
                          color:        '#6b7595',
                          fontFamily:   "'Rajdhani',sans-serif",
                          marginLeft:   '4px',
                        }}>
                          {sets.length > 1 ? `${sets.length} sets available` : ''}
                        </span>
                      </div>

                      {/* Set cards grid */}
                      <div style={{
                        display:             'grid',
                        gridTemplateColumns: 'repeat(auto-fill,minmax(220px,1fr))',
                        gap:                 '10px',
                        paddingLeft:         '16px',
                      }}>
                        {sets.map((quiz, setIndex) => (
                          <SetCard
                            key={quiz.id}
                            quiz={quiz}
                            setIndex={setIndex}
                            isNat={isNat}
                            accent={accent}
                            setColor={SET_COLORS[setIndex % SET_COLORS.length]}
                            onClick={() => onStart(quiz.id)}
                          />
                        ))}
                      </div>

                    </div>
                  ))}
                </div>

              </div>
            )
          })
        )}
      </div>
    </div>
  )
}

/* ── Set card ── */
interface SetCardProps {
  quiz:      Quiz
  setIndex:  number
  isNat:     boolean
  accent:    string
  setColor:  string
  onClick:   () => void
}

const SET_LETTERS = ['A','B','C','D','E','F']

function SetCard({ quiz, setIndex, isNat, setColor, onClick }: SetCardProps) {
  const diffStyle = DIFF_STYLES[quiz.difficulty] ?? DIFF_STYLES.Medium
  const letter    = SET_LETTERS[setIndex] ?? String(setIndex + 1)

  return (
    <div
      onClick={onClick}
      style={{
        position:     'relative',
        borderRadius: '14px',
        padding:      '18px 18px 18px 18px',
        cursor:       'pointer',
        overflow:     'hidden',
        background:   '#161c32',
        border:       '1px solid rgba(255,255,255,0.07)',
        transition:   'all 0.25s',
        display:      'flex',
        flexDirection:'column',
        gap:          '10px',
      }}
      onMouseEnter={e => {
        const el = e.currentTarget
        el.style.borderColor = isNat ? 'rgba(0,212,255,0.4)' : 'rgba(168,85,247,0.4)'
        el.style.transform   = 'translateY(-3px)'
        el.style.boxShadow   = `0 8px 28px ${isNat ? 'rgba(0,212,255,0.12)' : 'rgba(168,85,247,0.12)'}`
      }}
      onMouseLeave={e => {
        const el = e.currentTarget
        el.style.borderColor = 'rgba(255,255,255,0.07)'
        el.style.transform   = 'translateY(0)'
        el.style.boxShadow   = 'none'
      }}
    >
      {/* Top accent bar */}
      <div style={{
        position:   'absolute',
        top:0, left:0, right:0,
        height:     '2px',
        background: `linear-gradient(90deg,${setColor},transparent)`,
      }} />

      {/* Top row — Set badge + difficulty */}
      <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between' }}>
        {/* Set letter badge */}
        <div style={{
          display:        'flex',
          alignItems:     'center',
          justifyContent: 'center',
          width:          '36px',
          height:         '36px',
          borderRadius:   '10px',
          background:     `rgba(${setColor === '#00d4ff' ? '0,212,255' : setColor === '#a855f7' ? '168,85,247' : setColor === '#00e676' ? '0,230,118' : '255,171,0'},0.12)`,
          border:         `1px solid ${setColor}30`,
          fontFamily:     "'Orbitron',monospace",
          fontWeight:     900,
          fontSize:       '16px',
          color:          setColor,
          flexShrink:     0,
        }}>
          {letter}
        </div>

        {/* Difficulty tag */}
        <span style={{
          fontSize:      '10px',
          fontWeight:    700,
          borderRadius:  '5px',
          padding:       '3px 9px',
          fontFamily:    "'Rajdhani',sans-serif",
          letterSpacing: '0.5px',
          ...diffStyle,
        }}>
          {quiz.difficulty}
        </span>
      </div>

      {/* Set label */}
      <div>
        <div style={{
          fontFamily:    "'Rajdhani',sans-serif",
          fontWeight:    700,
          fontSize:      '13px',
          color:         setColor,
          letterSpacing: '1px',
          marginBottom:  '3px',
        }}>
          {quiz.set_label || `Set ${letter}`}
        </div>
        <div style={{ fontSize:'11px', color:'#6b7595' }}>
          {quiz.questions?.length ?? 0} questions · {quiz.time_min} min
        </div>
      </div>

      {/* Start button */}
      <div style={{
        display:        'flex',
        alignItems:     'center',
        justifyContent: 'space-between',
        marginTop:      '4px',
        paddingTop:     '10px',
        borderTop:      '1px solid rgba(255,255,255,0.06)',
      }}>
        <span style={{ fontSize:'12px', color:'#6b7595', fontFamily:"'DM Sans',sans-serif" }}>
          Tap to start
        </span>
        <div style={{
          width:          '26px',
          height:         '26px',
          borderRadius:   '50%',
          display:        'flex',
          alignItems:     'center',
          justifyContent: 'center',
          background:     `${setColor}18`,
          color:          setColor,
          fontSize:       '14px',
        }}>
          →
        </div>
      </div>
    </div>
  )
}