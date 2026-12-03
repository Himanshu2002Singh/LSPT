import { legalPages } from '../data/legalPages.jsx'
import About from './About.jsx'
import Contact from './Contact.jsx'
import Home from './Home.jsx'
import Legal from './Legal.jsx'
import Services from './Services.jsx'

// A new page also needs its address in vercel.json.
export const pages = {
  '/': { content: <Home /> },
  '/about': { title: 'About us', content: <About /> },
  '/services': { title: 'Services', content: <Services /> },
  '/contact': { title: 'Contact us', content: <Contact /> },
}

for (const [slug, page] of Object.entries(legalPages))
  pages[`/${slug}`] = { title: page.title, content: <Legal page={page} /> }
