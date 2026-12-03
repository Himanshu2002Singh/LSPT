import { useEffect, useState } from 'react'
import Hero from './Hero.jsx'
import Steps from './Steps.jsx'
import Papers from './Papers.jsx'
import { whatsappLink } from './WhatsApp.jsx'
import CallbackForm from './CallbackForm.jsx'
import { company, faqs, loans } from './content.js'

export default function Home() {
  const [plan, setPlan] = useState({ amount: 50000, months: 18, rate: 24 })
  const [loan, setLoan] = useState('')

  // The page is drawn after load, so jump to #section links from other pages ourselves.
  useEffect(() => {
    if (window.location.hash) document.querySelector(window.location.hash)?.scrollIntoView()
  }, [])

  return (
    <>
      <Hero plan={plan} setPlan={setPlan} />

      <section id="loans" className="wrap">
        <h2>What do you need the money for?</h2>
        <ul className="loans">
          {loans.map((l) => (
            <li key={l.name}>
              <img src={l.image} alt={l.alt} loading="lazy" />
              <h3>{l.name}</h3>
              <p>{l.text}</p>
              <a href="#callback" onClick={() => setLoan(l.name)}>Ask about {l.name.toLowerCase()}s</a>
            </li>
          ))}
        </ul>
      </section>

      <section id="how" className="wrap">
        <h2>From first call to money in the bank</h2>
        <Steps plan={plan} />
      </section>

      <section id="papers" className="papers">
        <div className="wrap">
          <h2>Get your papers ready</h2>
          <p>You can apply if you are an adult living in India, earn regularly, and can repay without cutting into household needs.</p>
          <Papers />
        </div>
      </section>

      <section id="questions" className="wrap faq">
        <h2>Questions people ask first</h2>
        <div>
          {faqs.map(([q, a], i) => <details key={q} open={i === 0}><summary>{q}</summary><p>{a}</p></details>)}
        </div>
      </section>

      <section id="callback" className="callback">
        <div className="wrap">
          <div>
            <h2>Tell us where to call</h2>
            <p>We will call you back to talk about the loan. Asking does not commit you to anything.</p>
            <ul className="contact">
              {company.phone && <li><a href={`tel:+91${company.phone}`}>Call {company.phone}</a></li>}
              {whatsappLink && <li><a href={whatsappLink} target="_blank" rel="noreferrer">WhatsApp us</a></li>}
              <li><a href={`mailto:${company.email}`}>{company.email}</a></li>
            </ul>
          </div>
          <CallbackForm amount={plan.amount} loan={loan} />
        </div>
      </section>
    </>
  )
}
