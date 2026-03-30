'use client'

export default function ContactPanel() {
  return (
    <div className="container">

      {/* 🔥 TITLE */}
      <h1 className="title">Get In Touch</h1>

      {/* 💎 CONTACT CARD */}
      <div className="card">

        <h2 className="heading">Let’s Connect ⌯⌲</h2>

        <p className="sub">
          I'm open to internships, collaborations, and exciting opportunities.
          Feel free to reach out!
        </p>

        <div className="contactList">

          {/* ✅ EMAIL FIXED */}
          <a href="mailto:bhavanis_cse2023@ksit.edu.in" className="item">
            <span>📧</span>
            <div>
              <p>Email</p>
              <h4>bhavanis_cse2023@ksit.edu.in</h4>
            </div>
          </a>

          {/* ✅ LINKEDIN FIXED */}
          <a
            href="https://www.linkedin.com/in/bhavani-s-6984302b9"
            target="_blank"
            rel="noopener noreferrer"
            className="item"
          >
            <span>💼</span>
            <div>
              <p>LinkedIn</p>
              <h4>linkedin.com/in/bhavani-s</h4>
            </div>
          </a>

          {/* ✅ GITHUB (already correct, just added rel) */}
          <a
            href="https://github.com/Bhavani027"
            target="_blank"
            rel="noopener noreferrer"
            className="item"
          >
            <span>💻</span>
            <div>
              <p>GitHub</p>
              <h4>github.com/Bhavani027</h4>
            </div>
          </a>

        </div>

      </div>

      {/* 🎨 STYLES */}
      <style jsx>{`
        .container {
          min-height: 100vh;
          padding: 60px 80px;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .title {
          font-size: 30px;
          margin-bottom: 40px;
          background: linear-gradient(90deg,#a78bfa,#6366f1);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          letter-spacing: 2px;
        }

        .card {
          width: 100%;
          max-width: 700px;
          padding: 40px;
          border-radius: 20px;
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.08);
          backdrop-filter: blur(20px);
          transition: 0.4s;
          box-shadow: 0 0 40px rgba(168,85,247,0.1);
        }

        .card:hover {
          transform: translateY(-8px);
          box-shadow: 0 0 60px rgba(168,85,247,0.5);
          border: 1px solid rgba(168,85,247,0.6);
        }

        .heading {
          font-size: 22px;
          margin-bottom: 10px;
        }

        .sub {
          color: #aaa;
          margin-bottom: 30px;
          line-height: 1.6;
        }

        .contactList {
          display: flex;
          flex-direction: column;
          gap: 15px;
        }

        .item {
          display: flex;
          align-items: center;
          gap: 15px;
          padding: 15px;
          border-radius: 14px;
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(168,85,247,0.2);
          transition: 0.3s;
          text-decoration: none;
        }

        .item span {
          font-size: 22px;
        }

        .item p {
          font-size: 12px;
          color: #aaa;
        }

        .item h4 {
          font-size: 14px;
          color: #ddd;
        }

        .item:hover {
          transform: translateX(8px);
          background: rgba(168,85,247,0.2);
          box-shadow: 0 0 25px rgba(168,85,247,0.5);
        }
      `}</style>

    </div>
  )
}