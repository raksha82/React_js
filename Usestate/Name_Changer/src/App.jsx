import { useState } from 'react'
import './App.css'

function App() {
  const [name, setName] = useState("Raksha")

  return (
    <>
      <section id="center">
        
        <h1>Hello , {name} !</h1>
        <h4>Your name will change when you click the button.</h4>
          
        <button
          type="button"
          className="counter"
          onClick={() => setName(name => name == "Raksha" ? "Priya" : "Raksha")}
         >
          Change Name
        </button>
      </section>

      
    </>
  )
}

export default App
