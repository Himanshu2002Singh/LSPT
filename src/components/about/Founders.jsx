import { founders, thought } from '../../data/about.js'

export default function Founders() {
  return (
    <>
      <section className="founders">
        <div>
          <h1>Loans that look you in the eye</h1>
          <p>Laccho Solutions is an Indore company. We help shopkeepers, women’s groups and families borrow small amounts on terms they can read and repay.</p>
        </div>
        {founders.map(([name, photo]) => (
          <figure key={name}>
            <img src={photo} alt={name} width="776" height="1380" />
            <figcaption>{name}</figcaption>
          </figure>
        ))}
      </section>
      <section className="thought">
        <figure className="wrap">
          <blockquote>“{thought}”</blockquote>
          <figcaption>{founders.map(([name]) => name).join(' and ')}, founders</figcaption>
        </figure>
      </section>
    </>
  )
}
