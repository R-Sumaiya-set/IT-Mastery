export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer style={{ position:'relative', zIndex:10 }}>

      {/* Top glowing divider */}
      <div style={{
        height:     '1px',
        background: 'linear-gradient(90deg,transparent,rgba(0,212,255,0.4),rgba(168,85,247,0.4),transparent)',
      }} />

      <div style={{
        background: 'rgba(7,9,15,0.95)',
        padding:    '48px 24px 28px',
      }}>
        <div style={{
          maxWidth: '1000px',
          margin:   '0 auto',
          width:    '100%',
        }}>

          {/* ── Top section ── */}
          <div style={{
            display:             'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap:                 '40px',
            marginBottom:        '40px',
          }}>

            {/* Brand column */}
            <div>
              <div style={{
                fontFamily:    "'Orbitron', monospace",
                fontWeight:    900,
                fontSize:      '20px',
                letterSpacing: '3px',
                background:    'linear-gradient(135deg,#00d4ff,#a855f7)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor:  'transparent',
                backgroundClip: 'text',
                marginBottom:  '4px',
              }}>
                IT MASTERY
              </div>
              <div style={{
                fontFamily:    "'Rajdhani', sans-serif",
                fontSize:      '11px',
                letterSpacing: '3px',
                color:         '#6b7595',
                textTransform: 'uppercase',
                marginBottom:  '16px',
              }}>
               IT Quiz Platform
              </div>
              <p style={{
                fontSize:   '13px',
                color:      '#6b7595',
                lineHeight: '1.7',
                maxWidth:   '260px',
              }}>
                Helping students master IT concepts through
                daily quizzes, instant feedback, and competitive rankings.
              </p>

              {/* Social / contact links */}
              <div style={{ display:'flex', gap:'10px', marginTop:'20px', flexWrap:'wrap' }}>
                {[
                  { label:'📘 Facebook', href:'#' },
                  { label:'📧 Contact',  href:'#' },
                ].map(s => (
                  <a key={s.label} href={s.href}
                    style={{
                      fontSize:     '12px',
                      fontWeight:   600,
                      color:        '#6b7595',
                      textDecoration:'none',
                      padding:      '6px 14px',
                      borderRadius: '20px',
                      border:       '1px solid rgba(255,255,255,0.1)',
                      transition:   'all 0.2s',
                      fontFamily:   "'DM Sans',sans-serif",
                    }}
                    onMouseEnter={e => {
                      e.currentTarget.style.color       = '#00d4ff'
                      e.currentTarget.style.borderColor = 'rgba(0,212,255,0.4)'
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.color       = '#6b7595'
                      e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'
                    }}
                  >
                    {s.label}
                  </a>
                ))}
              </div>
            </div>

            {/* Curriculum column */}
            <div>
              <div style={{
                fontFamily:    "'Rajdhani',sans-serif",
                fontWeight:    700,
                fontSize:      '12px',
                letterSpacing: '3px',
                textTransform: 'uppercase',
                color:         '#00d4ff',
                marginBottom:  '16px',
              }}>
                Curriculum
              </div>
              {[
                { label:'🌐 National ICT',     sub:'Sri Lanka DoE Syllabus' },
                { label:'🎓 Cambridge IGCSE',       sub:'International IT'       }
              ].map(item => (
                <div key={item.label} style={{ marginBottom:'14px' }}>
                  <div style={{
                    fontSize:   '13px',
                    fontWeight: 600,
                    color:      '#9ba3bf',
                    marginBottom:'2px',
                    fontFamily: "'DM Sans',sans-serif",
                  }}>
                    {item.label}
                  </div>
                  <div style={{ fontSize:'11px', color:'#6b7595' }}>
                    {item.sub}
                  </div>
                </div>
              ))}
            </div>

            {/* Stats column */}
            <div>
              <div style={{
                fontFamily:    "'Rajdhani',sans-serif",
                fontWeight:    700,
                fontSize:      '12px',
                letterSpacing: '3px',
                textTransform: 'uppercase',
                color:         '#a855f7',
                marginBottom:  '16px',
              }}>
                Platform
              </div>
              {[
                { icon:'⚡', text:'New quiz added daily'            },
                { icon:'🏆', text:'Live leaderboard rankings'       },
                { icon:'💡', text:'Instant answer explanations'     },
                { icon:'📱', text:'Works on mobile & desktop'       },
                { icon:'🔒', text:'No login needed for students'    },
                { icon:'🆓', text:'100% free for students'          },
              ].map(item => (
                <div key={item.text}
                  style={{
                    display:      'flex',
                    alignItems:   'center',
                    gap:          '8px',
                    marginBottom: '10px',
                    fontSize:     '13px',
                    color:        '#6b7595',
                    fontFamily:   "'DM Sans',sans-serif",
                  }}>
                  <span style={{ fontSize:'14px' }}>{item.icon}</span>
                  {item.text}
                </div>
              ))}
            </div>

          </div>

          {/* ── Divider ── */}
          <div style={{
            height:       '1px',
            background:   'rgba(255,255,255,0.06)',
            marginBottom: '24px',
          }} />

          {/* ── Bottom bar ── */}
          <div style={{
            display:        'flex',
            alignItems:     'center',
            justifyContent: 'space-between',
            flexWrap:       'wrap',
            gap:            '12px',
          }}>

            {/* Copyright */}
            <div style={{
              fontSize:   '12px',
              color:      '#6b7595',
              fontFamily: "'DM Sans',sans-serif",
            }}>
              © {year} IT Mastery · Built for IT Students
            </div>

          </div>
        </div>
      </div>
    </footer>
  )
}