import Callback from '../components/shared/Callback.jsx'

export default function Legal({ page }) {
  return (
    <>
      <article className="wrap legal">
        <h1>{page.title}</h1>
        {page.body.map(([title, text]) => <section key={title}><h2>{title}</h2><p>{text}</p></section>)}
      </article>
      <Callback />
    </>
  )
}
