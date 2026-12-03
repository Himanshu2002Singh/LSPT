import { company } from '../../data/company.js'

export default function OfficeMap() {
  return <iframe className="map" title="Map showing our office" src={`https://www.google.com/maps?q=${encodeURIComponent(company.map)}&output=embed`} loading="lazy" />
}
