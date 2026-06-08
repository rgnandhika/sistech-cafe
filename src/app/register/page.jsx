"use client"
import { useState } from 'react'

export default function Page() {
  const [buttonHovered, setButtonHovered] = useState(false)

  const pageStyle = {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    padding: '20px 14px',
  }

  const formBoxStyle = {
    width: '100%',
    maxWidth: '420px',
    padding: '32px',
    backgroundColor: '#fff',
    borderRadius: '18px',
    boxShadow: '0 16px 48px rgba(0, 0, 0, 0.08)',
    border: '1px solid rgba(255, 116, 177, 0.15)',
  }

  const inputStyle = {
    width: '93%',
    padding: '12px 14px',
    marginTop: '16px',
    borderRadius: '12px',
    border: '1px solid #ddd',
    outline: 'none',
    fontSize: '15px',
  }

  const buttonStyle = {
    width: '100%',
    padding: '12px 14px',
    marginTop: '16px',
    borderRadius: '12px',
    backgroundColor: '#ff74b1',
    border: 'none',
    color: '#fff',
    boxShadow: '0 4px 12px rgba(255, 116, 177, 0.3)',
    fontWeight: 700,
    fontSize: '15px',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    transform: buttonHovered ? 'scale(1.02)' : 'scale(1)',
  }

  const titleStyle = {
    margin: 0,
    marginBottom: '10px',
    fontSize: '28px',
    letterSpacing: '-0.03em',
    color: '#ff74b1',
  }

  const subtitleStyle = {
    margin: 0,
    marginBottom: '24px',
    color: '#666',
    lineHeight: 1.65,
  }

  const linkStyle = {
    color: '#ff74b1',
    textDecoration: 'underline',
  }

  return (
    <div style={pageStyle}>
      <div style={formBoxStyle}>
        <form action="/register" method="post">
          <h2 style={titleStyle}>Register</h2>
          <p style={subtitleStyle}>Create a new account to get started.</p>
          <input type="text" name="name" placeholder="Full Name" required style={inputStyle} />
          <input type="email" name="email" placeholder="Email" required style={inputStyle} />
          <input type="password" name="password" placeholder="Password" required style={inputStyle} />
          <button type="submit" name="register" style={buttonStyle} onMouseEnter={() => setButtonHovered(true)} onMouseLeave={() => setButtonHovered(false)}>
            Register
          </button>
          <p style={{ marginTop: '18px', color: '#555', fontSize: '14px' }}>
            Already have an account? <a href="/login" style={linkStyle}>Login here</a>
          </p>
        </form>
      </div>
    </div>
  )
}

