import React, { useEffect, useState } from 'react'
import '../styles/navbar.css'

const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [active, setActive] = useState('home')

  useEffect(() => {
    const sections = document.querySelectorAll('section[id]')
    const handleScroll = () => {
      let cur = ''
      sections.forEach(s => { if (window.scrollY >= s.offsetTop - 100) cur = s.id })
      setActive(cur)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <div className="navbar-links">
          {navItems.map(({ label, href }) => (
            <a
              key={href}
              href={href}
              className={active === href.slice(1) ? 'active' : ''}
            >
              {label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  )
}
