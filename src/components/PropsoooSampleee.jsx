import React from 'react'

function Voice({ speaker, message }){
  return (
    <div style={{marginBottom:8}}>
      <strong>{speaker}</strong>: <em>{message}</em>
    </div>
  )
}

export default function PropsoooSampleee(){
  const voices = [
    { speaker: "Citizen Emmanuel Dela Cruz", message: "Transparency ay mahalaga." },
    { speaker: "Student Sean Paredes", message: "Hayaan ninyong marinig ang aming mga tinig." },
    { speaker: "Activist Jermaine Castillo", message: "Humiling ng pananagutan." }
  ]

  return (
    <div className="card">
      <h2>Props — Passing messages</h2>
      <p>This example shows how components receive <code>props</code>. Here we pass different civic messages to the <code>Voice</code> component.</p>
      {voices.map((v, i)=> <Voice key={i} speaker={v.speaker} message={v.message} />)}
    </div>
  )
}
