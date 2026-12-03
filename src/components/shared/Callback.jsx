import { company, phoneText, whatsappLink } from '../../data/company.js'
import CallbackForm from './CallbackForm.jsx'

export default function Callback({ amount, loan }) {
  return (
    <section id="callback" className="callback">
      <div className="wrap">
        <div>
          <h2>Tell us where to call</h2>
          <p>We will call you back to talk about the loan. Asking does not commit you to anything.</p>
          <ul className="contact">
            {company.phone && <li><a href={`tel:+91${company.phone}`}>Call {phoneText}</a></li>}
            {whatsappLink && <li><a href={whatsappLink} target="_blank" rel="noreferrer">WhatsApp us</a></li>}
            <li><a href={`mailto:${company.email}`}>{company.email}</a></li>
          </ul>
        </div>
        <CallbackForm amount={amount} loan={loan} />
      </div>
    </section>
  )
}
