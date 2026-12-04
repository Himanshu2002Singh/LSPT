import { purpose } from '../../data/about.js'

const icons = {
  vision: (
    <svg viewBox="0 0 32 32" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M16 4v4M16 24v4M4 16h4M24 16h4M7.5 7.5l2.8 2.8M21.7 21.7l2.8 2.8M24.5 7.5l-2.8 2.8M10.3 21.7l-2.8 2.8" />
      <circle cx="16" cy="16" r="5" />
    </svg>
  ),
  mission: (
    <svg viewBox="0 0 32 32" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M16 3l10 4.5v7.5c0 6.5-4.3 11.8-10 14-5.7-2.2-10-7.5-10-14V7.5L16 3z" />
      <path d="M11.5 16.5l3 3 6-6.5" />
    </svg>
  ),
}

export default function Purpose() {
  return (
    <section className="wrap purpose-section">
      <div className="section-head">
        <h2>Where we’re headed</h2>
        <p>Simple, honest credit built for today’s generation and everyday families alike.</p>
      </div>
      <div className="purpose">
        {purpose.map((item) => (
          <div className="purpose-card" key={item.id}>
            <div className="purpose-top">
              <span className="tag">{item.tag}</span>
              <span className="purpose-icon">{icons[item.id]}</span>
            </div>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
            <ul className="purpose-pills">
              {item.points.map((pt) => <li key={pt}>{pt}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
