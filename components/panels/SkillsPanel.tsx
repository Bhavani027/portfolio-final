'use client'

export default function SkillsPanel() {
  const sections = [
    {
      title: 'Frontend',
      skills: ['HTML', 'CSS','Next.js'],
    },
    {
      title: 'Backend',
      skills: ['C', 'Python','Java'],
    },
    {
      title: 'Languages',
      skills: ['Java', 'Python', 'C'],
    },
  ]

  return (
    <div className="container">

      <h1 className="mainTitle">Skills & Expertise</h1>

      {/* 🔥 SKILL CARDS GRID */}
      <div className="grid">
        {sections.map((sec) => (
          <div key={sec.title} className="card">
            <h2 className="cardTitle">{sec.title}</h2>

            <div className="skillsWrap">
              {sec.skills.map((skill) => (
                <span key={skill} className="skill">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* 🚀 HACKATHON */}
      <div className="hackathon">
        <h1 className="mainTitle">Hackathon</h1>

        <div className="hackCard">
          <h2>🚀 TrueLens</h2>

          <p>
            Built an AI-powered system to detect fake and manipulated content
            using machine learning techniques. Designed for real-time analysis
            and deepfake detection.
          </p>

          <div className="techWrap">
            {['AI', 'Machine Learning', 'Python', 'Deep Learning'].map((t) => (
              <span key={t} className="tech">{t}</span>
            ))}
          </div>
        </div>
      </div>

      {/* 🎨 STYLES */}
      <style jsx>{`
        .container {
          padding: 60px 80px;
          min-height: 100vh;
        }

        .mainTitle {
          font-size: 28px;
          margin-bottom: 40px;
          background: linear-gradient(90deg,#a78bfa,#6366f1);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          letter-spacing: 2px;
        }

        /* 🔥 GRID */
        .grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 25px;
        }

        /* 🔥 CARD */
        .card {
          padding: 25px;
          border-radius: 18px;
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.08);
          backdrop-filter: blur(20px);
          transition: 0.4s;
          position: relative;
          overflow: hidden;
        }

        .card::before {
          content: '';
          position: absolute;
          inset: 0;
          background: radial-gradient(circle at top right, rgba(168,85,247,0.3), transparent);
          opacity: 0;
          transition: 0.4s;
        }

        .card:hover::before {
          opacity: 1;
        }

        .card:hover {
          transform: translateY(-8px);
          box-shadow: 0 0 40px rgba(168,85,247,0.4);
          border: 1px solid rgba(168,85,247,0.5);
        }

        .cardTitle {
          margin-bottom: 15px;
          color: #c4b5fd;
          font-size: 18px;
        }

        .skillsWrap {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
        }

        /* 🔥 SKILL CHIP */
        .skill {
          padding: 8px 14px;
          border-radius: 999px;
          font-size: 13px;
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(168,85,247,0.2);
          color: #ddd;
          transition: 0.3s;
        }

        .skill:hover {
          transform: scale(1.1);
          background: rgba(168,85,247,0.3);
          box-shadow: 0 0 20px rgba(168,85,247,0.6);
          color: white;
        }

        /* 🚀 HACKATHON */
        .hackathon {
          margin-top: 60px;
        }

        .hackCard {
          margin-top: 20px;
          padding: 30px;
          border-radius: 20px;
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.08);
          backdrop-filter: blur(20px);
          transition: 0.4s;
          box-shadow: 0 0 30px rgba(168,85,247,0.1);
        }

        .hackCard:hover {
          transform: translateY(-10px);
          box-shadow: 0 0 60px rgba(168,85,247,0.6);
        }

        .hackCard h2 {
          margin-bottom: 10px;
        }

        .hackCard p {
          color: #aaa;
          margin-bottom: 15px;
          line-height: 1.6;
        }

        .techWrap {
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
        }

        .tech {
          padding: 6px 12px;
          border-radius: 8px;
          font-size: 12px;
          background: rgba(168,85,247,0.1);
          border: 1px solid rgba(168,85,247,0.3);
          color: #a78bfa;
        }
      `}</style>

    </div>
  )
}