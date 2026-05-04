'use client'

import { useState, useRef } from 'react'
import Logo from './Logo'

type Screen = 'home' | 'national' | 'cambridge' | 'quiz' | 'ranking' | 'admin'

interface NavProps {
  screen:    Screen
  setScreen: (s: Screen) => void
}

const NAV_LINKS: { id: Screen; label: string }[] = [
  { id: 'home',    label: 'Home'        },
  { id: 'ranking', label: '🏆 Rankings' },
]

export default function Nav({ screen, setScreen }: NavProps) {
  const [menuOpen, setMenuOpen] = useState(false)

  // ── Secret admin access via logo taps ──
  const tapCount = useRef(0)
  const tapTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)

  const handleLogoTap = () => {
    tapCount.current += 1
    clearTimeout(tapTimer.current)

    if (tapCount.current >= 5) {
      tapCount.current = 0
      setScreen('admin')
      setMenuOpen(false)
      return
    }

    // Navigate home on single tap
    setScreen('home')
    setMenuOpen(false)

    // Reset tap count after 2 seconds of inactivity
    tapTimer.current = setTimeout(() => {
      tapCount.current = 0
    }, 2000)
  }

  const handleNav = (id: Screen) => {
    setScreen(id)
    setMenuOpen(false)
  }

  return (
    <>
      {/* Glowing top border */}
      <div style={{
        height:     '1px',
        background: 'linear-gradient(90deg,transparent,#00d4ff,#a855f7,transparent)',
        opacity:    0.6,
      }} />

      <nav style={{
        position:             'sticky',
        top:                  0,
        zIndex:               200,
        background:           'rgba(7,9,15,0.88)',
        backdropFilter:       'blur(24px)',
        WebkitBackdropFilter: 'blur(24px)',
        borderBottom:         '1px solid rgba(255,255,255,0.06)',
      }}>

        {/* ── Main bar ── */}
        <div style={{
          display:        'flex',
          alignItems:     'center',
          justifyContent: 'space-between',
          padding:        '0 24px',
          height:         '64px',
          maxWidth:       '1200px',
          margin:         '0 auto',
          width:          '100%',
        }}>

          {/* Logo — tap 5 times for secret admin access */}
          <div
            onClick={handleLogoTap}
            style={{ cursor:'pointer', flexShrink:0 }}
          >
            <Logo />
          </div>

          {/* Centre tagline — hidden on mobile */}
          <div
            className="hide-mobile"
            style={{
              position:      'absolute',
              left:          '50%',
              transform:     'translateX(-50%)',
              pointerEvents: 'none',
            }}
          >
            <span style={{
              fontFamily:          "'Rajdhani',sans-serif",
              fontWeight:          600,
              fontSize:            '11px',
              letterSpacing:       '4px',
              textTransform:       'uppercase',
              background:          'linear-gradient(135deg,#00d4ff,#a855f7)',
              WebkitBackgroundClip:'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip:      'text',
              opacity:             0.85,
            }}>
              IT Quiz Platform
            </span>
          </div>

          {/* ── Right side ── */}
          <div style={{ display:'flex', alignItems:'center', gap:'6px', flexShrink:0 }}>

            {/* Desktop nav links */}
            <div className="desktop-nav" style={{ display:'flex', alignItems:'center', gap:'4px' }}>

              {NAV_LINKS.map(link => {
                const isActive = screen === link.id
                return (
                  <button
                    key={link.id}
                    onClick={() => handleNav(link.id)}
                    style={{
                      position:     'relative',
                      padding:      '8px 16px',
                      borderRadius: '8px',
                      fontSize:     '13px',
                      fontWeight:   500,
                      fontFamily:   "'DM Sans',sans-serif",
                      cursor:       'pointer',
                      transition:   'all 0.2s',
                      border:       isActive
                        ? '1px solid rgba(0,212,255,0.4)'
                        : '1px solid transparent',
                      background:   isActive
                        ? 'linear-gradient(135deg,rgba(0,212,255,0.12),rgba(123,47,255,0.12))'
                        : 'transparent',
                      color:        isActive ? '#00d4ff' : '#9ba3bf',
                    }}
                    onMouseEnter={e => {
                      if (!isActive) {
                        e.currentTarget.style.color       = '#dde3f0'
                        e.currentTarget.style.background  = 'rgba(255,255,255,0.05)'
                        e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'
                      }
                    }}
                    onMouseLeave={e => {
                      if (!isActive) {
                        e.currentTarget.style.color       = '#9ba3bf'
                        e.currentTarget.style.background  = 'transparent'
                        e.currentTarget.style.borderColor = 'transparent'
                      }
                    }}
                  >
                    {link.label}

                    {/* Active indicator dot */}
                    {isActive && (
                      <div style={{
                        position:     'absolute',
                        bottom:       '-1px',
                        left:         '50%',
                        transform:    'translateX(-50%)',
                        width:        '4px',
                        height:       '4px',
                        borderRadius: '50%',
                        background:   '#00d4ff',
                        boxShadow:    '0 0 6px #00d4ff',
                      }} />
                    )}
                  </button>
                )
              })}

              {/* Live badge 
              <div style={{
                display:      'flex',
                alignItems:   'center',
                gap:          '5px',
                marginLeft:   '6px',
                padding:      '5px 12px',
                borderRadius: '20px',
                background:   'rgba(0,230,118,0.08)',
                border:       '1px solid rgba(0,230,118,0.2)',
              }}> 
                <div style={{
                  width:        '6px',
                  height:       '6px',
                  borderRadius: '50%',
                  background:   '#00e676',
                  boxShadow:    '0 0 6px #00e676',
                  animation:    'pulse 2s infinite',
                }} />
                <span style={{
                  fontSize:      '11px',
                  fontWeight:    700,
                  color:         '#00e676',
                  fontFamily:    "'Rajdhani',sans-serif",
                  letterSpacing: '1px',
                }}>
                  LIVE
                </span>
              </div>*/}
            </div>

            {/* Hamburger — mobile only */}
            <button
              className="hamburger"
              onClick={() => setMenuOpen(o => !o)}
              style={{
                background:   'transparent',
                border:       '1px solid rgba(255,255,255,0.13)',
                borderRadius: '8px',
                padding:      '8px 10px',
                cursor:       'pointer',
                color:        '#9ba3bf',
                fontSize:     '18px',
                lineHeight:   1,
                display:      'none',
              }}
            >
              {menuOpen ? '✕' : '☰'}
            </button>
          </div>
        </div>

        {/* ── Mobile dropdown menu ── */}
        {menuOpen && (
          <div
            className="mobile-menu"
            style={{
              borderTop:  '1px solid rgba(255,255,255,0.07)',
              background: 'rgba(7,9,15,0.97)',
              padding:    '12px 24px 16px',
            }}
          >
            {NAV_LINKS.map(link => {
              const isActive = screen === link.id
              return (
                <button
                  key={link.id}
                  onClick={() => handleNav(link.id)}
                  style={{
                    display:      'block',
                    width:        '100%',
                    textAlign:    'left',
                    padding:      '12px 16px',
                    borderRadius: '10px',
                    fontSize:     '15px',
                    fontWeight:   500,
                    fontFamily:   "'DM Sans',sans-serif",
                    cursor:       'pointer',
                    marginBottom: '4px',
                    border:       'none',
                    background:   isActive ? 'rgba(0,212,255,0.1)' : 'transparent',
                    color:        isActive ? '#00d4ff' : '#9ba3bf',
                    transition:   'all 0.15s',
                  }}
                >
                  {link.label}
                </button>
              )
            })}

            {/* Live badge in mobile menu */}
            <div style={{
              display:    'flex',
              alignItems: 'center',
              gap:        '6px',
              padding:    '10px 16px',
              marginTop:  '4px',
            }}>
              <div style={{
                width:        '6px',
                height:       '6px',
                borderRadius: '50%',
                background:   '#00e676',
                boxShadow:    '0 0 6px #00e676',
              }} />
              <span style={{
                fontSize:      '12px',
                fontWeight:    700,
                color:         '#00e676',
                fontFamily:    "'Rajdhani',sans-serif",
                letterSpacing: '1px',
              }}>
                LIVE — Rankings update in real time
              </span>
            </div>
          </div>
        )}
      </nav>

      {/* Responsive styles */}
      <style>{`
        @media (max-width: 640px) {
          .desktop-nav { display: none !important; }
          .hamburger   { display: block !important; }
          .hide-mobile { display: none !important; }
        }
        @media (min-width: 641px) {
          .mobile-menu { display: none !important; }
        }
      `}</style>
    </>
  )
}