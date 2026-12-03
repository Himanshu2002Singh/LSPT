import { loanId, loans } from '../../data/content.js'

export default function LoanMenu() {
  return (
    <section className="menu">
      <div className="wrap">
        <div>
          <h1>Start with what you need</h1>
          <p>Choose the closest match. On the call we talk through the amount, the cost and the instalment.</p>
        </div>
        <ul>
          {loans.map((l) => <li key={l.name}><a href={`#${loanId(l)}`}>{l.name}</a></li>)}
        </ul>
      </div>
    </section>
  )
}
