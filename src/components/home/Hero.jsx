import { useState } from 'react'
import { rupees, schedule } from '../../utils/loan.js'

function Slider({ label, value, shown, ...range }) {
  return (
    <label className="slider">
      <span>{label}</span>
      <output>{shown}</output>
      <input type="range" value={value} aria-valuetext={shown} {...range} />
    </label>
  )
}

export default function Hero({ plan, setPlan }) {
  const { amount, months, rate } = plan
  const set = (key) => (e) => setPlan({ ...plan, [key]: +e.target.value })
  const [picked, setPicked] = useState(7)
  const { emi, owed, interest } = schedule(amount, rate, months)
  const month = Math.min(picked, months)
  const left = rupees(owed[month - 1])

  return (
    <section className="hero">
      <div className="wrap">
        <div className="pitch">
          <span className="hero-pill">Transparent Small Credit • India</span>
          <h1>Small loans that get lighter every month</h1>
          <p lang="hi">हर किश्त के साथ बोझ थोड़ा हल्का।</p>
          <p>For your shop, your group or your home. See every instalment before you sign.</p>
          <a className="btn" href="#callback">Get a call back</a>
          <ul className="trust-list">
            <li>Written Key Fact Statement</li>
            <li>Zero hidden charges</li>
            <li>Direct bank transfer</li>
          </ul>
        </div>

        <div className="calc">
          <p className="emi"><strong>{rupees(emi)}</strong> a month</p>
          <Slider label="Loan amount" shown={rupees(amount)} value={amount} min="5000" max="300000" step="5000" onChange={set('amount')} />
          <Slider label="Time to repay" shown={`${months} months`} value={months} min="6" max="36" onChange={set('months')} />
          <Slider label="Interest per year" shown={`${rate}%`} value={rate} min="12" max="36" onChange={set('rate')} />
          <p className="note">
            Total interest {rupees(interest)}. This is an example on a reducing balance. Your own rate and charges will be in your Key Fact Statement.
          </p>
        </div>
      </div>

        <div className="bars-wrap wrap">
          <div className="bars-head">
            <span>Drag across months to see your remaining balance</span>
            <span className="left" aria-hidden="true"><strong>{left}</strong> left in month {month}</span>
          </div>
          <div className="bars">
            {owed.slice(0, months).map((o, i) => (
              <i key={i} className={i === month - 1 ? 'on' : undefined} style={{ height: `${(o / amount) * 100}%`, '--ink': 1 - (i / months) * 0.86, '--i': i }} />
            ))}
            <input type="range" aria-label="Month" aria-valuetext={`${left} left in month ${month}`} min="1" max={months} value={month} onChange={(e) => setPicked(+e.target.value)} />
          </div>
        </div>
    </section>
  )
}
