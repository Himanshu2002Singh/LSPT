import { steps } from '../../data/content.js'
import { rupees, schedule } from '../../utils/loan.js'

const Phone = () => (
  <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
    <path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" />
  </svg>
)

// Each step shows the moment itself, using the figures picked in the calculator.
export default function Steps({ plan }) {
  const { emi, interest } = schedule(plan.amount, plan.rate, plan.months)
  const scenes = [
    <div className="call">
      <img src="/favicon.svg" alt="" width="64" height="64" />
      <b>Laccho Solutions</b>
      <span>is calling you back</span>
      <div><i><Phone /></i><i><Phone /></i></div>
    </div>,
    <div className="chat">
      <p>What is the loan for?</p>
      <p>A second sewing machine.</p>
      <p>What can you pay each month?</p>
      <p>About {rupees(Math.ceil(emi / 500) * 500)}.</p>
    </div>,
    <dl className="paper">
      <dt>Loan</dt><dd>{rupees(plan.amount)}</dd>
      <dt>Interest</dt><dd>{plan.rate}% a year</dd>
      <dt>Monthly</dt><dd>{rupees(emi)}</dd>
      <dt>For</dt><dd>{plan.months} months</dd>
      <dt>Total</dt><dd>{rupees(plan.amount + interest)}</dd>
    </dl>,
    <div className="sms">
      <span>Your bank</span><span>now</span>
      <p><b>{rupees(plan.amount)}</b> credited to your account.</p>
    </div>,
  ]

  return (
    <section id="how" className="wrap">
      <h2>From first call to money in the bank</h2>
      <ol className="steps">
        {steps.map(([title, text], i) => (
          <li key={title}>
            <div className="scene" aria-hidden="true">{scenes[i]}</div>
            <h3>{i + 1}. {title}</h3>
            <p>{text}</p>
          </li>
        ))}
      </ol>
      <p className="note">Example figures, taken from the calculator at the top. Fees are extra and are listed in your offer.</p>
    </section>
  )
}
