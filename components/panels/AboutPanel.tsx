'use client'

export default function AboutPanel() {
  return (
    <div
      style={{
        width: '100%',
        padding: '20px 80px 60px', // 🔥 reduced top padding (FIX GAP)
        minHeight: '100vh'
      }}
    >

      {/* 🔥 TOP PROFILE CARD */}
      <div style={topCard}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          
          <div style={logoStyle}>BH</div>

          <div>
            <h2 style={{ fontSize: '26px', marginBottom: '5px' }}>
              Bhavani S
            </h2>
            <p style={{ color: '#a78bfa' }}>
              Student · AI & ML Enthusiast
            </p>
          </div>

        </div>
      </div>

      {/* 🔥 ABOUT */}
      <SectionTitle title="About Me" />

      <div style={card}>
        <p style={{ color: '#ccc', lineHeight: '1.8' }}>
          I am a 3rd year B.E Computer Science Engineering student with a strong
          interest in software development, AI, and Machine Learning. I have a
          solid foundation in Java, Python, and C along with front-end skills in
          HTML and CSS. I enjoy learning new skills, building practical projects,
          and applying my knowledge to real-world problems, including AI-based
          solutions. I am continuously enhancing my abilities through hands-on
          learning and am currently open to internship opportunities where I can
          contribute and grow as a developer.
        </p>
      </div>

      {/* 🔥 EDUCATION */}
      <SectionTitle title="Education" />

      <div style={grid}>
        <div style={cardStyle}>
          <h3 style={titleStyle}>🎓 Degree</h3>
          <p style={mainText}>B.E. Computer Science Engineering</p>
          <p style={subText}>3rd Year</p>
          <p style={subText}>K S Institute Of Technology</p>
          <p style={subText}>2023 – 2027</p>
        </div>

        <div style={cardStyle}>
          <h3 style={titleStyle}>🏫 Pre-University</h3>
          <p style={mainText}>Bright Way PU College</p>
          <p style={subText}>Percentage : 94%</p>
        </div>

        <div style={cardStyle}>
          <h3 style={titleStyle}>📘 School</h3>
          <p style={mainText}>Bright Way School</p>
          <p style={subText}>SSLC Percentage : 89.6%</p>
        </div>
      </div>

      {/* 🔥 QUALITIES */}
      <SectionTitle title="Qualities" />

      <div style={card}>
        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          {[
            'Quick Learner',
            'Problem Solver',
            'Detail-Oriented',
            'Self-Driven',
            'Creative'
          ].map((item) => (
            <span key={item} style={badge}>
              {item}
            </span>
          ))}
        </div>
      </div>

    </div>
  )
}

/* 🔥 COMPONENT: PREMIUM TITLE */
function SectionTitle({ title }: { title: string }) {
  return (
    <h2
      style={{
        marginTop: '40px',
        marginBottom: '15px',
        fontSize: '18px',
        letterSpacing: '2px',
        textTransform: 'uppercase',
        background: 'linear-gradient(90deg,#a78bfa,#6366f1)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        fontWeight: 600
      }}
    >
      {title}
    </h2>
  )
}

/* 🎨 STYLES */

const topCard: React.CSSProperties = {
  padding: '25px',
  borderRadius: '18px',
  background: 'rgba(255,255,255,0.03)',
  border: '1px solid rgba(255,255,255,0.08)',
  backdropFilter: 'blur(20px)',
  boxShadow: '0 0 40px rgba(168,85,247,0.08)',
  marginBottom: '30px'
}

const logoStyle: React.CSSProperties = {
  width: '65px',
  height: '65px',
  borderRadius: '14px',
  background: 'linear-gradient(135deg,#6366f1,#a855f7)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontWeight: 'bold',
  fontSize: '20px',
  boxShadow: '0 0 25px rgba(168,85,247,0.4)'
}

const card: React.CSSProperties = {
  padding: '25px',
  borderRadius: '18px',
  background: 'rgba(255,255,255,0.03)',
  border: '1px solid rgba(255,255,255,0.08)',
  backdropFilter: 'blur(20px)'
}

const grid: React.CSSProperties = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
  gap: '20px'
}

const cardStyle: React.CSSProperties = {
  padding: '20px',
  borderRadius: '16px',
  background: 'rgba(255,255,255,0.03)',
  border: '1px solid rgba(255,255,255,0.08)',
  backdropFilter: 'blur(20px)',
  boxShadow: '0 0 25px rgba(168,85,247,0.05)'
}

const titleStyle: React.CSSProperties = {
  color: '#a78bfa',
  marginBottom: '10px',
  fontSize: '14px'
}

const mainText: React.CSSProperties = {
  fontWeight: 600,
  marginBottom: '5px'
}

const subText: React.CSSProperties = {
  color: '#aaa',
  fontSize: '14px'
}

const badge: React.CSSProperties = {
  padding: '8px 14px',
  borderRadius: '10px',
  background: 'rgba(255,255,255,0.05)',
  border: '1px solid rgba(255,255,255,0.1)',
  fontSize: '13px'
}