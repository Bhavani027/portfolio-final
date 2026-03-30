'use client'

export default function ProjectsPanel() {
  const projects = [
    {
      title: 'Truelens',
      desc: 'Detects AI-generated files using ML models and signal processing techniques.',
      tech: ['Python', 'ML', 'FastAPI','DeepLearning','CNN'],
      
    },
    {
      title: 'CTDM System',
      desc: 'Cloud-Based Automation Framework for Clinical Data Management',
      tech: ['SendGrid ', 'Cloud-Computing', 'Flask ','SQL Alchemy'],
      
    },
    {
      title: 'Portfolio Website',
      desc: 'Personal portfolio with modern UI, animations, and responsive design.',
      tech: ['Next.js', 'TypeScript', 'Tailwind'],
      
    }
  ]

  return (
    <div
      style={{
        width: '100%',
        padding: '40px 80px',
        minHeight: '100vh'
      }}
    >

      {/* 🔥 TITLE */}
      <h2 style={title}>Projects</h2>

      {/* 🔥 GRID */}
      <div style={grid}>
        {projects.map((p, i) => (
          <div key={i} style={card} className="project-card">

            {/* TITLE */}
            <h3 style={cardTitle}>{p.title}</h3>

            {/* DESC */}
            <p style={desc}>{p.desc}</p>

            {/* TECH STACK */}
            <div style={techContainer}>
              {p.tech.map((t) => (
                <span key={t} style={techBadge}>{t}</span>
              ))}
            </div>

            {/* BUTTON */}
            

          </div>
        ))}
      </div>

      {/* 🔥 HOVER EFFECT */}
      <style jsx>{`
        .project-card:hover {
          transform: translateY(-8px) scale(1.02);
          box-shadow: 0 0 40px rgba(168,85,247,0.4);
          border: 1px solid rgba(168,85,247,0.6);
        }
      `}</style>

    </div>
  )
}

/* 🎨 STYLES */

const title: React.CSSProperties = {
  fontSize: '22px',
  marginBottom: '25px',
  background: 'linear-gradient(90deg,#a78bfa,#6366f1)',
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
  letterSpacing: '2px'
}

const grid: React.CSSProperties = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
  gap: '25px'
}

const card: React.CSSProperties = {
  padding: '25px',
  borderRadius: '18px',
  background: 'rgba(255,255,255,0.03)',
  border: '1px solid rgba(255,255,255,0.08)',
  backdropFilter: 'blur(20px)',
  transition: '0.4s ease',
  boxShadow: '0 0 25px rgba(168,85,247,0.08)',
  cursor: 'pointer'
}

const cardTitle: React.CSSProperties = {
  fontSize: '18px',
  marginBottom: '10px'
}

const desc: React.CSSProperties = {
  color: '#aaa',
  fontSize: '14px',
  marginBottom: '15px',
  lineHeight: '1.6'
}

const techContainer: React.CSSProperties = {
  display: 'flex',
  gap: '10px',
  flexWrap: 'wrap',
  marginBottom: '15px'
}

const techBadge: React.CSSProperties = {
  padding: '6px 12px',
  borderRadius: '8px',
  fontSize: '12px',
  background: 'rgba(168,85,247,0.1)',
  border: '1px solid rgba(168,85,247,0.3)',
  color: '#a78bfa'
}

const btn: React.CSSProperties = {
  marginTop: '10px',
  padding: '10px 18px',
  borderRadius: '10px',
  background: 'linear-gradient(135deg,#6366f1,#a855f7)',
  border: 'none',
  color: 'white',
  cursor: 'pointer',
  fontSize: '13px',
  boxShadow: '0 0 20px rgba(168,85,247,0.4)'
}