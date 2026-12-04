import { founders, thought, values } from '../../data/about.js'

export default function Founders() {
  return (
    <>
      <section className="about-hero">
        <div className="wrap">
          <span className="eyebrow">Laccho Solutions • Indore</span>
          <h1>Loans built on clarity, trust, and human conversation</h1>
          <p>We started in Indore with a simple belief: borrowing money for your shop, your family, or your next milestone should never feel confusing or intimidating.</p>
        </div>
      </section>

      <section className="wrap founder-stories">
        {founders.map((f) => (
          <article className="founder-row" key={f.name}>
            <div className="founder-box">
              <img src={f.photo} alt={f.name} width="800" height="800" />
            </div>
            <div className="founder-copy">
              <span className="founder-role">{f.role}</span>
              <h2>{f.name}</h2>
              <p className="founder-lead">{f.headline}</p>
              {f.story.map((para) => <p key={para}>{para}</p>)}
            </div>
          </article>
        ))}
      </section>

      <section className="wrap values-section">
        <div className="section-head">
          <h2>What we stand by</h2>
          <p>Three principles that guide every loan conversation we have.</p>
        </div>
        <div className="values-grid">
          {values.map(([title, text], i) => (
            <div className="value-card" key={title}>
              <span className="value-num">0{i + 1}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="wrap thought-wrap">
        <figure className="thought">
          <blockquote>“{thought}”</blockquote>
          <figcaption>{founders.map((f) => f.name).join(' & ')} — Founders</figcaption>
        </figure>
      </section>
    </>
  )
}
