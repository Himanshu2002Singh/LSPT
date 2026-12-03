import { faqs } from '../../data/content.js'

export default function Questions() {
  return (
    <section id="questions" className="wrap faq">
      <h2>Questions people ask first</h2>
      <div>
        {faqs.map(([q, a], i) => <details key={q} open={i === 0}><summary>{q}</summary><p>{a}</p></details>)}
      </div>
    </section>
  )
}
