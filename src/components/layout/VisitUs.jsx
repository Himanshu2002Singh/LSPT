import { company, directionsLink } from '../../data/company.js'
import OfficeMap from '../shared/OfficeMap.jsx'

export default function VisitUs() {
  return (
    <section className="place">
      <div>
        <h2>Visit us</h2>
        <address>{company.address}</address>
        <a href={directionsLink} target="_blank" rel="noreferrer">Get directions</a>
      </div>
      <OfficeMap />
    </section>
  )
}
