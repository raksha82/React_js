import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  const [show, setShow] = useState(false)
  const [text, setText] = useState("")
  
  
  return (
    <>
      <section id="center">

       <label>Enter the Password</label>
       <input type={show ? "text" : "password"}  value={text} onChange={(e) => setText(e.target.value)} />

        <button
          type="button"
          className="counter"
          onClick={() => setShow(show => !show )}
        >
        Show / Hide 
        </button>
      </section>

    
    </>
  )
}

export default App
