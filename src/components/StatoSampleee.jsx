import React, { useState } from 'react'

export default function StatoSampleee(){
  const [count, setCount] = useState(0)

  return (
    <div className="card">
      <h2>State — Counting voices</h2>
      <p>Each press represents one more voice joining the cause.</p>
      <div className="counter" style={{marginTop:8}}>
        <button className="button" onClick={()=>setCount(c=>c-1)} aria-label="decrease">−</button>
        <div><strong>{count}</strong> voices</div>
        <button className="button primary" onClick={()=>setCount(c=>c+1)} aria-label="increase">+</button>
      </div>
      <p style={{marginTop:12}}><small>Pilipinas Kong Mahal.</small></p>
    </div>
  )
}
