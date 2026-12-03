import { loans } from '../../data/content.js'

export default function Loans({ onAsk }) {
  return (
    <section id="loans" className="wrap">
      <h2>What do you need the money for?</h2>
      <ul className="loans">
        {loans.map((l) => (
          <li key={l.name}>
            <img src={l.image} alt={l.alt} loading="lazy" />
            <h3>{l.name}</h3>
            <p>{l.text}</p>
            <a href="#callback" onClick={() => onAsk(l.name)}>Ask about {l.name.toLowerCase()}s</a>
          </li>
        ))}
      </ul>
    </section>
  )
}
