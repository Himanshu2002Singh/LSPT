import wordmark from './assets/wordmark.svg'
import logo from './assets/logo.svg'
import { company } from './content.js'
import WhatsApp, { whatsappLink } from './WhatsApp.jsx'
import Home from './Home.jsx'
import Legal, { legalPages } from './Legal.jsx'

const nav = [
  ['/#loans', 'Loans'],
  ['/#how', 'How it works'],
  ['/#papers', 'Documents'],
  ['/#questions', 'Questions'],
]

const place = company.address && encodeURIComponent(company.address)

export default function App() {
  const page = legalPages[window.location.pathname.replace(/\//g, '')]
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className="top">
        <a href="/" className="brand"><img src={wordmark} alt="Laccho, home" width="124" height="32" /></a>
        <nav aria-label="Main">
          {nav.map(([href, label]) => <a key={href} href={href}>{label}</a>)}
        </nav>
        <a className="btn" href="/#callback">Get a call back</a>
      </header>
      <main id="main">{page ? <Legal page={page} /> : <Home />}</main>
      <footer>
        {place && (
          <section className="place">
            <div>
              <h2>Visit us</h2>
              <address>{company.address}</address>
              <a href={`https://www.google.com/maps/search/?api=1&query=${place}`} target="_blank" rel="noreferrer">Get directions</a>
            </div>
            <iframe title="Map showing our office" src={`https://www.google.com/maps?q=${place}&output=embed`} loading="lazy" />
          </section>
        )}
        <img src={logo} alt={company.name} width="168" height="70" loading="lazy" />
        <nav aria-label="Footer">
          {nav.map(([href, label]) => <a key={href} href={href}>{label}</a>)}
          {Object.entries(legalPages).map(([slug, p]) => <a key={slug} href={`/${slug}`}>{p.title}</a>)}
        </nav>
        <p>
          © {new Date().getFullYear()} {company.name}
          {company.cin && <><br />CIN {company.cin}</>}
        </p>
      </footer>
      {whatsappLink && <WhatsApp />}
    </>
  )
}
