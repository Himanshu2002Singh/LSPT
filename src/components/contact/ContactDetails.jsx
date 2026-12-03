import { company, directionsLink, phoneText, whatsappLink } from '../../data/company.js'
import OfficeMap from '../shared/OfficeMap.jsx'

export default function ContactDetails() {
  return (
    <section className="reach">
      <div className="wrap">
        <div>
          <h1>Call, message or drop in</h1>
          <dl>
            {company.phone && <><dt>Phone</dt><dd><a href={`tel:+91${company.phone}`}>{phoneText}</a></dd></>}
            {whatsappLink && <><dt>WhatsApp</dt><dd><a href={whatsappLink} target="_blank" rel="noreferrer">Start a chat</a></dd></>}
            <dt>Email</dt><dd><a href={`mailto:${company.email}`}>{company.email}</a></dd>
            {company.address && <><dt>Office</dt><dd><address>{company.address}</address><a href={directionsLink} target="_blank" rel="noreferrer">Get directions</a></dd></>}
          </dl>
        </div>
        {company.address && <OfficeMap />}
      </div>
    </section>
  )
}
