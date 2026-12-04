import { loanId, loans } from '../../data/content.js'

export default function LoanDetails({ onAsk }) {
  return (
    <div className="wrap details">
      {loans.map((l) => {
        const detail = l.service ? { ...l, ...l.service } : l
        return (
          <section key={l.name} id={loanId(l)}>
            <img src={detail.image} alt={detail.alt} loading="lazy" />
            <div>
              {detail.headline && <span className="loan-tag">{l.name}</span>}
              <h2>{detail.headline || l.name}</h2>
              <p>{detail.text}</p>
              <ul>{detail.uses.map((use) => <li key={use}>{use}</li>)}</ul>
              <a className="btn" href="#callback" onClick={() => onAsk(l.name)}>Ask about this loan</a>
            </div>
          </section>
        )
      })}
    </div>
  )
}
