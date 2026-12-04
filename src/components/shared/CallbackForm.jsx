import { useState } from 'react'
import { company, phoneText } from '../../data/company.js'
import { loans } from '../../data/content.js'
import { leadText, parseLead } from '../../utils/lead.js'

export default function CallbackForm({ amount, loan }) {
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | sent | failed
  const [lead, setLead] = useState(null)

  async function submit(e) {
    e.preventDefault()
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form))
    const parsed = parseLead(data)
    setErrors(parsed.errors)
    if (!parsed.ok) return form.elements[Object.keys(parsed.errors)[0]].focus()

    setLead(parsed.lead)
    setStatus('sending')
    const sent = await fetch('/api/lead', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    }).then((r) => r.status === 204, () => false)
    setStatus(sent ? 'sent' : 'failed')
  }

  if (status === 'sent')
    return <p className="done" role="status">Thank you, {lead.name}. We will call you on {lead.phone}.</p>

  const field = (name) => ({
    id: name,
    name,
    'aria-invalid': !!errors[name],
    'aria-describedby': errors[name] && `${name}-error`,
  })
  const error = (name) => errors[name] && <small id={`${name}-error`}>{errors[name]}</small>

  return (
    <form onSubmit={submit} noValidate>
      <div><label htmlFor="name">Your name</label><input {...field('name')} autoComplete="name" />{error('name')}</div>
      <div><label htmlFor="phone">Mobile number</label><input {...field('phone')} type="tel" autoComplete="tel" />{error('phone')}</div>
      <div><label htmlFor="town">Town or village</label><input {...field('town')} autoComplete="address-level2" />{error('town')}</div>
      <div>
        <label htmlFor="loan">Loan</label>
        <select {...field('loan')} key={loan} defaultValue={loan}>
          <option value="">Choose one</option>
          {loans.map((l) => <option key={l.name}>{l.name}</option>)}
        </select>
        {error('loan')}
      </div>
      <div><label htmlFor="amount">Amount in rupees</label><input {...field('amount')} key={amount} defaultValue={amount} inputMode="numeric" /></div>
      <input className="trap" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <button type="submit" className="btn" disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : 'Ask for a call back'}</button>
      <p className="note">We use these details only to call you about a loan. <a href="/privacy">Privacy policy</a></p>
      {status === 'failed' && (
        <p className="failed" role="alert">
          Online call-back submission is not active right now.{' '}
          {company.phone && <><a href={`tel:+91${company.phone}`}>Call {phoneText}</a> or{' '}</>}
          <a href={`mailto:${company.email}?subject=${encodeURIComponent('Call back for a loan')}&body=${encodeURIComponent(leadText(lead))}`}>send your request by email</a>.
        </p>
      )}
    </form>
  )
}
