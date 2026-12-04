import { loans } from '../../data/content.js'

export default function Loans({ onAsk }) {
  return (
    <section id="loans" className="wrap">
      <div className="loans-head">
        <h2>What do you need the money for?</h2>
        <a className="loans-all" href="/services">Compare all loans →</a>
      </div>
      <ul className="loans">
        {loans.map((l) => (
          <li key={l.name}>
            <img src={l.image} alt={l.alt} loading="lazy" />
            <h3>{l.name}</h3>
            <p>{l.text}</p>
            <a href="#callback" onClick={() => onAsk(l.name)}>Ask about {l.name.toLowerCase()}s</a>
          </li>
        ))}
        <li className="loan-cta">
          <span className="loan-cta-tag">1-on-1 guidance</span>
          <h3>Not sure which loan fits?</h3>
          <p>Tell us what you need and what you can comfortably pay each month—we’ll suggest the clearest option on a quick call.</p>
          <a className="btn" href="#callback" onClick={() => onAsk('')}>Talk to our team</a>
        </li>
      </ul>
    </section>
  )
}
