'use client'

import { useState } from 'react'
import type { RankingEntry } from '@/lib/types'

interface Props {
  rankings:  RankingEntry[]
  adminMode: boolean
  onDelete:  (id: number) => void
}

const FILTERS = [
  { id: 'all',       label: 'All'           },
  { id: 'national',  label: '🌐 National'   },
  { id: 'cambridge', label: '🎓 Cambridge'  },
]

export default function RankingScreen({ rankings, adminMode, onDelete }: Props) {
  const [filter, setFilter] = useState('all')

  const data  = filter === 'all' ? rankings : rankings.filter(r => r.curriculum === filter)
  const top3  = data.slice(0, 3)

  const podiumOrder = top3.length >= 3 ? [top3[1], top3[0], top3[2]]
                    : top3.length === 2 ? [top3[1], top3[0]]
                    : top3

  const podiumCls   = top3.length >= 3 ? ['p2','p1','p3']
                    : top3.length === 2 ? ['p2','p1'] : ['p1']

  const medals      = top3.length >= 3 ? ['🥈','🥇','🥉']
                    : top3.length === 2 ? ['🥈','🥇'] : ['🥇']

  const podiumStyles: Record<string, { height: string; bg: string; border: string }> = {
    p1: { height: '90px',  bg: 'rgba(251,191,36,0.20)',  border: '1px solid rgba(251,191,36,0.55)'  },
    p2: { height: '66px',  bg: 'rgba(192,192,192,0.14)', border: '1px solid rgba(192,192,192,0.40)' },
    p3: { height: '50px',  bg: 'rgba(205,127,50,0.16)',  border: '1px solid rgba(205,127,50,0.45)'  },
  }

  return (
    <div style={{ position:'relative', zIndex:10 }}>
      <div style={{
        maxWidth:  '680px',
        margin:    '0 auto',
        padding:   '40px 24px 80px',
        width:     '100%',
      }}>

        {/* ── Header ── */}
        <div style={{ textAlign:'center', marginBottom:'28px' }}>
          <h1 style={{
            fontFamily:    "'Orbitron', monospace",
            fontWeight:    900,
            fontSize:      '26px',
            letterSpacing: '2px',
            marginBottom:  '6px',
          }}>
            🏆 LEADERBOARD
          </h1>
          <p style={{ fontSize:'14px', color:'#9ba3bf' }}>
            Top performers — updates live
          </p>
        </div>

        {/* ── Filter pills ── */}
        <div style={{
          display:        'flex',
          gap:            '8px',
          justifyContent: 'center',
          flexWrap:       'wrap',
          marginBottom:   '32px',
        }}>
          {FILTERS.map(f => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              style={{
                padding:       '8px 18px',
                borderRadius:  '20px',
                fontSize:      '11px',
                fontWeight:    700,
                fontFamily:    "'Rajdhani', sans-serif",
                letterSpacing: '1px',
                textTransform: 'uppercase',
                cursor:        'pointer',
                transition:    'all 0.2s',
                background:    filter === f.id ? 'rgba(0,212,255,0.12)' : 'transparent',
                border:        filter === f.id
                  ? '1px solid rgba(0,212,255,0.5)'
                  : '1px solid rgba(255,255,255,0.13)',
                color: filter === f.id ? '#00d4ff' : '#9ba3bf',
              }}
            >
              {f.label}
            </button>
          ))}
        </div>

        {data.length === 0 ? (
          <div style={{ textAlign:'center', padding:'60px 20px', color:'#6b7595' }}>
            <div style={{ fontSize:'46px', marginBottom:'12px' }}>📊</div>
            <p>No scores yet — be the first to attempt a quiz!</p>
          </div>
        ) : (
          <>
            {/* ── Podium ── */}
            {top3.length > 0 && (
              <div style={{
                display:        'flex',
                alignItems:     'flex-end',
                justifyContent: 'center',
                gap:            '10px',
                marginBottom:   '32px',
              }}>
                {podiumOrder.map((r, i) => {
                  const cls = podiumCls[i]
                  const ps  = podiumStyles[cls]
                  return (
                    <div key={r.id} style={{
                      flex:      1,
                      maxWidth:  '160px',
                      textAlign: 'center',
                    }}>
                      <div style={{ fontSize:'20px', marginBottom:'6px' }}>{medals[i]}</div>
                      <div style={{ fontSize:'28px', marginBottom:'6px' }}>{r.avatar}</div>
                      <div style={{
                        fontSize:     '13px',
                        fontWeight:   600,
                        marginBottom: '3px',
                        overflow:     'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace:   'nowrap',
                      }}>
                        {r.student_name}
                      </div>
                      <div style={{
                        fontFamily:          "'Orbitron', monospace",
                        fontWeight:          700,
                        fontSize:            '13px',
                        background:          'linear-gradient(135deg,#00d4ff,#a855f7)',
                        WebkitBackgroundClip:'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip:      'text',
                      }}>
                        {r.score}/{r.total}
                      </div>
                      {/* Podium block */}
                      <div style={{
                        height:       ps.height,
                        background:   ps.bg,
                        border:       ps.border,
                        borderRadius: '12px 12px 0 0',
                        marginTop:    '10px',
                      }} />
                    </div>
                  )
                })}
              </div>
            )}

            {/* ── Full ranking table ── */}
            <div style={{ display:'flex', flexDirection:'column', gap:'8px' }}>
              {data.map((r, i) => (
                <div
                  key={r.id}
                  style={{
                    display:      'flex',
                    alignItems:   'center',
                    gap:          '14px',
                    background:   '#161c32',
                    border:       '1px solid rgba(255,255,255,0.07)',
                    borderRadius: '12px',
                    padding:      '14px 18px',
                    transition:   'border-color 0.2s',
                  }}
                  onMouseEnter={e => (e.currentTarget.style.borderColor = 'rgba(255,255,255,0.18)')}
                  onMouseLeave={e => (e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)')}
                >
                  {/* Rank */}
                  <div style={{
                    fontFamily: "'Orbitron', monospace",
                    fontWeight: 700,
                    fontSize:   '13px',
                    color:      '#6b7595',
                    width:      '26px',
                    textAlign:  'center',
                    flexShrink: 0,
                  }}>
                    {i + 1}
                  </div>

                  {/* Avatar */}
                  <div style={{ fontSize:'22px', flexShrink:0 }}>{r.avatar}</div>

                  {/* Name + meta */}
                  <div style={{ flex:1, minWidth:0 }}>
                    <div style={{ fontWeight:600, fontSize:'14px' }}>{r.student_name}</div>
                    <div style={{ fontSize:'11px', color:'#6b7595', marginTop:'2px' }}>
                      {r.quiz_title} · {new Date(r.attempted_at).toLocaleDateString('en-GB')}
                    </div>
                  </div>

                  {/* Score */}
                  <div style={{ textAlign:'right', flexShrink:0 }}>
                    <div style={{
                      fontFamily:          "'Orbitron', monospace",
                      fontWeight:          700,
                      fontSize:            '15px',
                      background:          'linear-gradient(135deg,#00d4ff,#a855f7)',
                      WebkitBackgroundClip:'text',
                      WebkitTextFillColor: 'transparent',
                      backgroundClip:      'text',
                    }}>
                      {r.score}/{r.total}
                    </div>
                    <div style={{ fontSize:'11px', color:'#6b7595', marginTop:'2px' }}>{r.pct}%</div>
                  </div>

                  {/* Delete button — admin mode only */}
                  {adminMode && (
                    <button
                      onClick={() => onDelete(r.id)}
                      style={{
                        background: 'transparent',
                        border:     'none',
                        color:      'rgba(255,82,82,0.45)',
                        cursor:     'pointer',
                        fontSize:   '16px',
                        padding:    '4px 8px',
                        borderRadius:'6px',
                        transition: 'all 0.2s',
                        flexShrink: 0,
                      }}
                      onMouseEnter={e => {
                        e.currentTarget.style.color      = '#ff5252'
                        e.currentTarget.style.background = 'rgba(255,82,82,0.1)'
                      }}
                      onMouseLeave={e => {
                        e.currentTarget.style.color      = 'rgba(255,82,82,0.45)'
                        e.currentTarget.style.background = 'transparent'
                      }}
                    >
                      🗑
                    </button>
                  )}
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  )
}