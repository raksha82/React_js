import { useState } from 'react'
import './App.css'

function App() {
  
  let login=true;
      let display = login ? "Welcome User" : "Please Login";

  return (
    <>
     

      <h1>{display}</h1>
      
    </>
  )
}

export default App
