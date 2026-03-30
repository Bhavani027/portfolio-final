'use client'
import { useEffect, useState } from 'react'

export default function ProfilePanel() {
  const [image, setImage] = useState<string | null>(null)

  // LOAD IMAGE FROM LOCALSTORAGE
  useEffect(() => {
    const saved = localStorage.getItem('profile-image')
    if (saved) setImage(saved)
  }, [])

  // HANDLE UPLOAD
  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return

    const file = e.target.files[0]

    const reader = new FileReader()
    reader.onloadend = () => {
      const base64 = reader.result as string
      setImage(base64)
      localStorage.setItem('profile-image', base64)
    }
    reader.readAsDataURL(file)
  }

  return (
    <div
      style={{
        width: '100%',
        minHeight: '85vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '80px 100px',
        gap: '60px',
        flexWrap: 'nowrap' // 🔥 prevents image from going down
      }}
    >

      {/* LEFT SECTION */}
      <div style={{ maxWidth: '600px', flexShrink: 0 }}>
        <h1
          style={{
            fontSize: '64px',
            fontWeight: 700,
            lineHeight: '1.1'
          }}
        >
          Hi, I'm Bhavani
        </h1>

        <p
          style={{
            color: '#a78bfa',
            marginTop: '15px',
            fontSize: '20px'
          }}
        >
         Student · Aspiring Software Developer · AI & ML Enthusiast
        </p>

        <p
          style={{
            marginTop: '20px',
            color: '#aaa',
            lineHeight: '1.7',
            fontSize: '16px'
          }}
        >
          I love to build intelligent systems using AI, machine learning, and modern web technologies.
          Passionate about solving real-world problems with scalable solutions.
        </p>

        <button
          style={{
            marginTop: '30px',
            padding: '14px 28px',
            borderRadius: '12px',
            background: 'linear-gradient(135deg,#6366f1,#a855f7)',
            border: 'none',
            color: 'white',
            cursor: 'pointer',
            fontSize: '15px',
            boxShadow: '0 0 25px rgba(168,85,247,0.5)'
          }}
        >
          Get Started →
        </button>
      </div>

      {/* RIGHT IMAGE */}
      <label
        style={{
          width: '360px',
          height: '360px',
          borderRadius: '50%',
          overflow: 'hidden',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          background: 'rgba(255,255,255,0.05)',
          boxShadow: '0 0 80px rgba(168,85,247,0.4)',
          flexShrink: 0 // 🔥 prevents shrinking
        }}
      >
        {image ? (
          <img
            src={image}
            alt="profile"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover'
            }}
          />
        ) : (
          <span style={{ color: '#aaa', fontSize: '14px' }}>
            Click to Upload
          </span>
        )}

        <input
          type="file"
          accept="image/*"
          onChange={handleUpload}
          style={{ display: 'none' }}
        />
      </label>
    </div>
  )
}