import { useState } from 'react'
import wordmark from '../../assets/wordmark.svg'
import { nav } from '../../data/content.js'

export default function Header({ path }) {
  const [open, setOpen] = useState(false)

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className="top">
        <a href="/" className="brand"><img src={wordmark} alt="Laccho, home" width="124" height="32" /></a>
          <nav id="site-nav" className={open ? 'open' : undefined} aria-label="Main">
            {nav.map(([href, label]) => (
              <a key={href} href={href} aria-current={href === path ? 'page' : undefined} onClick={() => setOpen(false)}>
                {label}
              </a>
            ))}
          </nav>
          <div className="top-actions">
            <a className="btn header-cta" href="#callback" onClick={() => setOpen(false)}>Get a call back</a>
            <button
              type="button"
              className="menu-toggle"
              aria-expanded={open}
              aria-controls="site-nav"
              aria-label={open ? 'Close menu' : 'Open menu'}
              onClick={() => setOpen((v) => !v)}
            >
              <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
              </svg>
            </button>
          </div>
      </header>
    </>
  )
}
