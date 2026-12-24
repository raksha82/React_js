import { useState } from 'react'
import './App.css'
import Parent from './Parent'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <section id="center">
        
        <div>
          <h1>Get started</h1>
        </div>
        <button
          type="button"
          className="counter"
          onClick={() => setCount((count) => count + 1)}>
          Increment
        </button>
        <Parent count={count}></Parent>
      </section>

     
    </>
  )
}

export default App
