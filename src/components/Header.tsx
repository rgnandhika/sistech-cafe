"use client"
import Link from 'next/link'
import { useState } from 'react'
import ThemeSwitcher from './ThemeSwitcher'

function Header() {
  const [hovered, setHovered] = useState<string | null>(null)

  const getNavLinkStyle = (id: string) => ({
    transform: hovered === id ? 'scale(1.05)' : 'scale(1)',
    transition: 'transform 0.3s ease',
    cursor: 'pointer',
    display: 'inline-block',
    color: hovered === id ? '#ff74b1' : 'inherit',
  })

  const loginStyle = {
    color: hovered === 'login' ? '#ff74b1' : '#fff',
    backgroundColor: hovered === 'login' ? '#fff' : '#ff74b1',
    padding: '7px 16px',
    borderRadius: '7px',
    textDecoration: 'none',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    display: 'inline-block',
    boxShadow: '0 4px 8px rgba(255, 116, 177, 0.3)',
    transform: hovered === 'login' ? 'scale(1.05)' : 'scale(1)',
  }

  return (
    <header className="header">
      <nav>
        <div className="logo"><Link href="/" style={{ color: '#ff74b1' }}>SISTECH CAFE</Link></div>
        <div className="nav-links">
          <Link style={getNavLinkStyle('menu')} href="/menu" onMouseEnter={() => setHovered('menu')} onMouseLeave={() => setHovered(null)}>Menu</Link>
          <Link style={getNavLinkStyle('about')} href="/about-us" onMouseEnter={() => setHovered('about')} onMouseLeave={() => setHovered(null)}>About Us</Link>
          <Link style={getNavLinkStyle('promo')} href="/promo" onMouseEnter={() => setHovered('promo')} onMouseLeave={() => setHovered(null)}>Promo</Link>
          <Link href="/login" style={loginStyle} onMouseEnter={() => setHovered('login')} onMouseLeave={() => setHovered(null)}>Login</Link>      
          <ThemeSwitcher/>
        </div>
      </nav>
    </header>
  )
}

export default Header