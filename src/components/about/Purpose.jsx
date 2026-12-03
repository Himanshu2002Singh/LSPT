import { purpose } from '../../data/about.js'

export default function Purpose() {
  return (
    <section className="wrap purpose">
      {purpose.map(([title, text]) => <div key={title}><h2>{title}</h2><p>{text}</p></div>)}
    </section>
  )
}
