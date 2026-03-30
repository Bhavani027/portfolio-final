'use client'
import { useState } from 'react'
import Topbar from './Topbar'

import ProfilePanel from './panels/ProfilePanel'
import AboutPanel from './panels/AboutPanel'
import SkillsPanel from './panels/SkillsPanel'
import ProjectsPanel from './panels/ProjectsPanel'
import ContactPanel from './panels/ContactPanel'

export default function Dashboard() {
  const [active, setActive] = useState('home')

  return (
    <div style={{
      minHeight: '100vh',
      background: '#050505',
      color: 'white'
    }}>

      <Topbar active={active} setActive={setActive} />

      <div style={{
        maxWidth: '1200px',
        margin: 'auto',
        padding: '40px 20px'
      }}>

        {active === 'home' && <ProfilePanel />}
        {active === 'about' && <AboutPanel />}
        {active === 'skills' && <SkillsPanel />}
        {active === 'projects' && <ProjectsPanel />}
        {active === 'contact' && <ContactPanel />}

      </div>

    </div>
  )
}