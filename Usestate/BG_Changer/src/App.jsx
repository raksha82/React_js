import { useState } from 'react'
import './App.css'

function App() {
  const [color, setColor] = useState(true)

  function setTheme()
  {
     setColor((prev) => !prev )
     console.log("Theme Changer Called");
     
  }

  return (
    <>
      <section id="center" style={{
        backgroundColor: color ? "black" : "white",
        color: color ? "white" : "black"
    }}>
        <div>
          <h1>Get started</h1>
          <p>
            Click the Theme Button to Change the Theme
          </p>
        </div>
        <button  style={{
        backgroundColor: color ? "black" : "white",
        color: color ? "white" : "black"
    }}
          type="button"
          className="counter"
          onClick={setTheme}>
          Theme Changer
        </button>
      </section>

      
    </>
  )
}

export default App
