import { purpose } from '../../data/about.js'

export default function Purpose() {
  return (
    <section className="wrap purpose">
      {purpose.map(([tag, title, text]) => (
        <div key={title}>
          <span className="tag">{tag}</span>
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
      ))}
    </section>
  )
}
