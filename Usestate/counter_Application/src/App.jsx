import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  
  return (
    <>
      <section id="center">
        
          <button
          type="button"
          className="counter"
          onClick={() => setCount(count => count + 1)}
        >
          Increment Count
        </button>

         <button
          type="button"
          className="counter"
          onClick={() => setCount(count => count -1 )}
        >
          Decrement Count
        </button>

        <button
          type="button"
          className="counter"
          onClick={() => setCount(0 )}
        >
          Reset Count
        </button>

        <h1>Value of count : {count}</h1>
      </section>

      

     
    </>
  )
}

export default App
