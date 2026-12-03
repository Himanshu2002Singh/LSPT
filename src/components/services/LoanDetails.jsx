import { loanId, loans } from '../../data/content.js'

export default function LoanDetails({ onAsk }) {
  return (
    <div className="wrap details">
      {loans.map((l) => (
        <section key={l.name} id={loanId(l)}>
          <img src={l.image} alt={l.alt} loading="lazy" />
          <div>
            <h2>{l.name}</h2>
            <p>{l.text}</p>
            <ul>{l.uses.map((use) => <li key={use}>{use}</li>)}</ul>
            <a className="btn" href="#callback" onClick={() => onAsk(l.name)}>Ask about this loan</a>
          </div>
        </section>
      ))}
    </div>
  )
}
