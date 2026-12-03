import wordmark from '../../assets/wordmark.svg'
import { nav } from '../../data/content.js'

export default function Header({ path }) {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className="top">
        <a href="/" className="brand"><img src={wordmark} alt="Laccho, home" width="124" height="32" /></a>
        <nav aria-label="Main">
          {nav.map(([href, label]) => <a key={href} href={href} aria-current={href === path ? 'page' : undefined}>{label}</a>)}
        </nav>
        <a className="btn" href="#callback">Get a call back</a>
      </header>
    </>
  )
}
