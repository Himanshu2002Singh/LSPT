import { useState } from 'react'
import { askFor, papers } from '../../data/content.js'

const Face = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect width="38" height="46" fill="#fff" />
    <circle cx="19" cy="17" r="8" fill="#8a8a8a" />
    <path d="M4 46c0-11 6-17 15-17s15 6 15 17z" fill="#8a8a8a" />
  </g>
)
const Lines = ({ x, y, widths }) => widths.map((w, i) => <rect key={i} x={x} y={+y + i * 13} width={w} height="5" fill="#a3a3a3" />)

const drawings = {
  aadhaar: <><rect width="160" height="100" fill="#e6e6e6" /><rect width="160" height="12" fill="#0d0d0d" /><Face x="12" y="22" /><Lines x="60" y="26" widths={[80, 56, 68]} /><text x="12" y="89">XXXX XXXX 4821</text></>,
  pan: <><rect width="160" height="100" fill="#4a4a4a" /><Face x="110" y="14" /><Lines x="12" y="18" widths={[78, 52, 64]} /><text x="12" y="86" fill="#fff">ABCDE1234F</text></>,
  bank: <><rect width="160" height="100" fill="#0d0d0d" /><rect x="8" y="8" width="70" height="84" fill="#fff" /><rect x="82" y="8" width="70" height="84" fill="#fff" /><Lines x="16" y="20" widths={[54, 54, 54, 54, 54]} /><Lines x="90" y="20" widths={[54, 54, 54]} /><text x="90" y="80">₹</text></>,
  address: <><rect x="6" y="0" width="92" height="100" fill="#e6e6e6" /><path d="M52 12 80 34H73V54H31V34H24z" fill="#0d0d0d" /><Lines x="20" y="66" widths={[64, 44]} /><rect x="108" y="30" width="46" height="58" fill="#4a4a4a" /><Face x="112" y="34" /></>,
  income: <><rect x="20" width="120" height="100" fill="#e6e6e6" /><text x="34" y="32" style={{ fontSize: 24 }}>₹</text><Lines x="62" y="18" widths={[64]} /><g fill="#0d0d0d"><rect x="34" y="72" width="18" height="16" opacity=".45" /><rect x="58" y="62" width="18" height="26" opacity=".6" /><rect x="82" y="52" width="18" height="36" opacity=".8" /><rect x="106" y="42" width="18" height="46" /></g></>,
}

export default function Papers() {
  const [ready, setReady] = useState([])
  const toggle = (id) => setReady(ready.includes(id) ? ready.filter((r) => r !== id) : [...ready, id])
  const all = ready.length === papers.length

  return (
    <section id="papers" className="papers">
      <div className="wrap">
        <h2>Get your papers ready</h2>
        <p>You can apply if you are an adult living in India, earn regularly, and can repay without cutting into household needs.</p>
        <div className="desk">
          <h3 id="tick">Tick what you already have</h3>
          <fieldset aria-labelledby="tick">
            {papers.map(([id, name, note]) => (
              <label key={id} className="doc">
                <svg viewBox="0 0 160 100" aria-hidden="true">{drawings[id]}</svg>
                <input type="checkbox" checked={ready.includes(id)} onChange={() => toggle(id)} />
                <span><b>{name}</b><br />{note}</span>
              </label>
            ))}
            <div className="count">
              <p role="status"><strong>{ready.length} of {papers.length}</strong> {all ? 'You are all set.' : 'ready'}</p>
              <a href="#callback">{all ? 'Get a call back' : 'Missing some? Ask for a call anyway'}</a>
            </div>
          </fieldset>
          <div className="ask">
            <h3>Before you sign, ask us for</h3>
            <ul>{askFor.map(([what, why]) => <li key={what}><b>{what}</b>{why}</li>)}</ul>
          </div>
        </div>
      </div>
    </section>
  )
}
