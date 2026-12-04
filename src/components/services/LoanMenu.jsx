import { loanId, loans } from '../../data/content.js'

export default function LoanMenu() {
  return (
    <section className="menu">
      <div className="wrap">
        <div>
          <h1>Start with what you need</h1>
          <p>From college goals and side-hustles to shops, groups, and home needs—pick a loan and see every cost upfront.</p>
        </div>
        <ul>
          {loans.map((l) => <li key={l.name}><a href={`#${loanId(l)}`}>{l.name}</a></li>)}
        </ul>
      </div>
    </section>
  )
}
