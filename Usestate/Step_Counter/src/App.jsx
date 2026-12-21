import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <section id="center">
        
        <div>
         
          <p>
            Press the Increment Button to Increment By 5
          </p>
        </div>

        <h1>Count is {count}</h1>
        <button
          type="button"
          className="counter"
          onClick={() => setCount(count => count + 5)}
        >
          Increment
        </button>

      </section>

      
    </>
  )
}

export default App
