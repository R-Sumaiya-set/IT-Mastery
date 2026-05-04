'use client'

type Screen = 'home' | 'national' | 'cambridge' | 'quiz' | 'ranking' | 'admin'

interface Props {
  quizCount: number
  rankCount: number
  setScreen: (s: Screen) => void
}

export default function HomeScreen({ quizCount, rankCount, setScreen }: Props) {
  return (
    <div style={{ position: 'relative', zIndex: 10 }}>

      {/* ── Hero Section ── */}
      <div style={{
        textAlign:  'center',
        padding:    '64px 24px 40px',
        width:      '100%',
      }}>

        {/* Badge */}
        <div style={{
          display:        'inline-flex',
          alignItems:     'center',
          gap:            '8px',
          padding:        '6px 18px',
          borderRadius:   '20px',
          marginBottom:   '24px',
          fontSize:       '12px',
          fontWeight:     500,
          color:          '#00d4ff',
          background:     'rgba(0,212,255,0.08)',
          border:         '1px solid rgba(0,212,255,0.22)',
          letterSpacing:  '0.5px',
        }}>
           Built for IT Students
        </div>

        {/* Main heading */}
        <h1 style={{
          fontFamily:    "'Orbitron', monospace",
          fontSize:      'clamp(24px, 5vw, 50px)',
          fontWeight:    900,
          lineHeight:    1.18,
          marginBottom:  '20px',
          letterSpacing: '1px',
          textAlign:     'center',
        }}>
          Master IT<br />
          <span className="shimmer-text">Outrank Everyone</span>
        </h1>

        {/* Subtitle */}
        <p style={{
          fontSize:   '16px',
          color:      '#9ba3bf',
          maxWidth:   '560px',
          margin:     '0 auto 36px auto',
          lineHeight: '1.75',
          textAlign:  'center',
        }}>
          Lesson-based quizzes for National O/L ICT and Cambridge Computer Science    
          <br></br>
          Attempt, compete, and rise to the top of the leaderboard.
        </p>

        {/* Stats row */}
        <div style={{
          display:        'flex',
          gap:            '20px',
          justifyContent: 'center',
          flexWrap:       'wrap',
          marginBottom:   '48px',
        }}>
          {[
            { value: quizCount, label: 'QUIZZES'       },
            { value: rankCount, label: 'ATTEMPTS'      },
            { value: '🔥',     label: 'DAILY UPDATED'  },
          ].map(stat => (
            <div key={stat.label} style={{
              display:        'flex',
              flexDirection:  'column',
              alignItems:     'center',
              background:     '#161c32',
              border:         '1px solid rgba(255,255,255,0.07)',
              borderRadius:   '14px',
              padding:        '16px 28px',
              minWidth:       '100px',
            }}>
              <span style={{
                fontFamily:          "'Orbitron', monospace",
                fontWeight:          700,
                fontSize:            '22px',
                background:          'linear-gradient(135deg,#00d4ff,#a855f7)',
                WebkitBackgroundClip:'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip:      'text',
              }}>
                {stat.value}
              </span>
              <span style={{
                fontSize:      '10px',
                color:         '#6b7595',
                marginTop:     '4px',
                letterSpacing: '0.8px',
              }}>
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* ── Curriculum Cards ── */}
      <div style={{
        maxWidth: '820px',
        margin:   '0 auto',
        padding:  '0 24px 80px',
        width:    '100%',
      }}>

        {/* Section label */}
        <p style={{
          textAlign:     'center',
          marginBottom:  '24px',
          fontFamily:    "'Rajdhani', sans-serif",
          fontWeight:    700,
          fontSize:      '12px',
          color:         '#6b7595',
          letterSpacing: '4px',
          textTransform: 'uppercase',
        }}>
          Choose Your Curriculum
        </p>

        {/* Grid */}
        <div style={{
          display:             'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap:                 '20px',
          width:               '100%',
        }}>

          {/* National card */}
          <CurriculumCard
            flag="🇱🇰"
            name="NATIONAL"
            nameColor="#00d4ff"
            desc="Sri Lanka O/L ICT — Department of Examinations syllabus. All units from the official ICT textbook."
            tags={['O/L ICT', 'English Medium']}
            tagColor="#00d4ff"
            tagBg="rgba(0,212,255,0.1)"
            tagBorder="rgba(0,212,255,0.2)"
            hoverBorder="rgba(0,212,255,0.5)"
            hoverShadow="rgba(0,212,255,0.13)"
            glowColor="#00d4ff"
            arrowColor="#00d4ff"
            arrowBg="rgba(0,212,255,0.1)"
            onClick={() => setScreen('national')}
          />

          {/* Cambridge card */}
          <CurriculumCard
            flag="🎓"
            name="CAMBRIDGE"
            nameColor="#a855f7"
            desc="Cambridge IGCSE · Computer Science. International syllabus with Cambridge assessment focus."
            tags={['IGCSE']}
            tagColor="#a855f7"
            tagBg="rgba(168,85,247,0.1)"
            tagBorder="rgba(168,85,247,0.2)"
            hoverBorder="rgba(168,85,247,0.5)"
            hoverShadow="rgba(168,85,247,0.13)"
            glowColor="#a855f7"
            arrowColor="#a855f7"
            arrowBg="rgba(168,85,247,0.1)"
            onClick={() => setScreen('cambridge')}
          />

        </div>
      </div>
    </div>
  )
}

/* ── Curriculum Card Component ── */
interface CardProps {
  flag:        string
  name:        string
  nameColor:   string
  desc:        string
  tags:        string[]
  tagColor:    string
  tagBg:       string
  tagBorder:   string
  hoverBorder: string
  hoverShadow: string
  glowColor:   string
  arrowColor:  string
  arrowBg:     string
  onClick:     () => void
}

function CurriculumCard({
  flag, name, nameColor, desc, tags,
  tagColor, tagBg, tagBorder,
  hoverBorder, hoverShadow,
  glowColor, arrowColor, arrowBg,
  onClick,
}: CardProps) {
  return (
    <div
      onClick={onClick}
      style={{
        position:     'relative',
        borderRadius: '20px',
        padding:      '32px 28px',
        cursor:       'pointer',
        overflow:     'hidden',
        background:   '#161c32',
        border:       '1px solid rgba(255,255,255,0.07)',
        transition:   'all 0.3s cubic-bezier(0.25,0.46,0.45,0.94)',
        width:        '100%',
      }}
      onMouseEnter={e => {
        const el = e.currentTarget
        el.style.borderColor = hoverBorder
        el.style.transform   = 'translateY(-4px)'
        el.style.boxShadow   = `0 20px 60px ${hoverShadow}`
      }}
      onMouseLeave={e => {
        const el = e.currentTarget
        el.style.borderColor = 'rgba(255,255,255,0.07)'
        el.style.transform   = 'translateY(0)'
        el.style.boxShadow   = 'none'
      }}
    >
      {/* Background glow blob */}
      <div style={{
        position:     'absolute',
        top:          '-60px',
        right:        '-60px',
        width:        '200px',
        height:       '200px',
        borderRadius: '50%',
        background:   glowColor,
        opacity:      0.07,
        pointerEvents:'none',
      }} />

      {/* Flag */}
      <span style={{ fontSize: '34px', marginBottom: '16px', display: 'block' }}>
        {flag}
      </span>

      {/* Name */}
      <div style={{
        fontFamily:    "'Orbitron', monospace",
        fontWeight:    700,
        fontSize:      '16px',
        marginBottom:  '8px',
        letterSpacing: '1.5px',
        color:         nameColor,
      }}>
        {name}
      </div>

      {/* Description */}
      <p style={{
        fontSize:     '13px',
        color:        '#9ba3bf',
        lineHeight:   '1.65',
        marginBottom: '20px',
      }}>
        {desc}
      </p>

      {/* Tags */}
      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
        {tags.map(tag => (
          <span key={tag} style={{
            fontSize:      '11px',
            fontWeight:    600,
            borderRadius:  '6px',
            padding:       '4px 10px',
            fontFamily:    "'Rajdhani', sans-serif",
            letterSpacing: '0.5px',
            color:         tagColor,
            background:    tagBg,
            border:        `1px solid ${tagBorder}`,
          }}>
            {tag}
          </span>
        ))}
      </div>

      {/* Arrow */}
      <div style={{
        position:       'absolute',
        bottom:         '28px',
        right:          '28px',
        width:          '34px',
        height:         '34px',
        borderRadius:   '50%',
        display:        'flex',
        alignItems:     'center',
        justifyContent: 'center',
        background:     arrowBg,
        color:          arrowColor,
        fontSize:       '16px',
        transition:     'transform 0.3s',
      }}>
        →
      </div>
    </div>
  )
}