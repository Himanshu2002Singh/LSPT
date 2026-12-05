import { useEffect } from 'react'
import Header from './components/layout/Header.jsx'
import Footer from './components/layout/Footer.jsx'
import WhatsAppButton from './components/layout/WhatsAppButton.jsx'
import { openPage } from './utils/openPage.js'
import { initScrollReveal } from './utils/scrollReveal.js'
import { pages } from './pages/index.jsx'

export default function App() {
  const path = window.location.pathname.replace(/(.)\/$/, '$1')
  const page = pages[path] ?? pages['/']
  useEffect(() => {
    openPage(page.title)
    return initScrollReveal()
  }, [page])

  return (
    <>
      <Header path={path} />
      <main id="main">{page.content}</main>
      <Footer showMap={path !== '/contact'} />
      <WhatsAppButton />
    </>
  )
}
