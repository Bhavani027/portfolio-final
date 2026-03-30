'use client'

export default function Topbar({ active, setActive }: any) {
  const menu = ['home', 'about', 'projects', 'skills', 'contact']

  return (
    <div style={{
      position: 'sticky',
      top: 0,
      zIndex: 50,
      backdropFilter: 'blur(12px)',
      background: 'rgba(10,10,15,0.7)',
      borderBottom: '1px solid rgba(255,255,255,0.05)'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: 'auto',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '18px 20px'
      }}>

        {/* 🔥 LOGO */}
        <div style={{
          width: '42px',
          height: '42px',
          borderRadius: '12px',
          background: 'linear-gradient(135deg,#6366f1,#ec4899)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontWeight: 700
        }}>
          BH
        </div>

        {/* 🔥 MENU */}
        <div style={{
          display: 'flex',
          gap: '28px',
          fontSize: '14px',
          letterSpacing: '0.5px'
        }}>
          {menu.map(item => (
            <span
              key={item}
              onClick={() => setActive(item)}
              style={{
                cursor: 'pointer',
                color: active === item ? '#a78bfa' : '#aaa',
                transition: '0.3s'
              }}
            >
              {item.toUpperCase()}
            </span>
          ))}
        </div>

      </div>
    </div>
  )
}