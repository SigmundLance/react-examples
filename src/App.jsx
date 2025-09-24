import React, { useState } from 'react'
import HelloSirMelo from './components/HelloSirMelo.jsx'
import PropsoooSampleee from './components/PropsoooSampleee.jsx'
import StatoSampleee from './components/StatoSampleee.jsx'

const examples = {
  hello: { label: "Hello — People's Revolution", comp: HelloSirMelo },
  props: { label: "Props — Voices & Messages", comp: PropsoooSampleee },
  state: { label: "State — Counting Voices", comp: StatoSampleee },
}

export default function App(){
  const [selected, setSelected] = useState('hello')
  const ExampleComponent = examples[selected].comp

  return (
    <div className="app">
      <header className="hero">
        <h1>People's Revolution — React Examples</h1>
        <p className="subtitle">Learning React, one civic voice at a time.</p>
        <div className="controls">
          <label>
            Choose example:
            <select value={selected} onChange={e=>setSelected(e.target.value)}>
              {Object.entries(examples).map(([key, val])=>(
                <option key={key} value={key}>{val.label}</option>
              ))}
            </select>
          </label>
        </div>
      </header>

      <main className="content">
        <ExampleComponent />
      </main>

      <footer className="footer">
        <small>Theme: People's Revolution — inspired by civic courage and unity.</small>
      </footer>
    </div>
  )
}
