import logo from '../../assets/logo.svg'
import { company } from '../../data/company.js'
import { homeSections, nav } from '../../data/content.js'
import { legalPages } from '../../data/legalPages.jsx'
import VisitUs from './VisitUs.jsx'

export default function Footer({ showMap }) {
  return (
    <footer>
      {showMap && company.address && <VisitUs />}
      <img src={logo} alt={company.name} width="168" height="70" loading="lazy" />
      <nav aria-label="Footer">
        {[...nav, ...homeSections].map(([href, label]) => <a key={href} href={href}>{label}</a>)}
        {Object.entries(legalPages).map(([slug, p]) => <a key={slug} href={`/${slug}`}>{p.title}</a>)}
      </nav>
      <p>
        © {new Date().getFullYear()} {company.name}
        {company.cin && <><br />CIN {company.cin}</>}
      </p>
    </footer>
  )
}
