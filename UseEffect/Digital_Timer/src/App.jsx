import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [time, setTime] = useState(0)
   const [isRunning, setIsRunning] = useState(false)

  useEffect(()=>{

    if (!isRunning) 
    return 
    
    const timer = setInterval(()=>{

        setTime(prev => prev+1)
    },1000)

    return()=>
    {
      clearInterval(timer)
    }

  },[isRunning])

  return (
    <>
      <section id="center">
        <div>
          <h1>Digital Timer</h1>
          <h1>{time}</h1>
        </div>
        <button
          type="button"
          className="counter"
          onClick={()=>setIsRunning(true)}
        >
          Start
        </button>
        <button
          type="button"
          className="counter"
          onClick={()=>setIsRunning(false)}
        >
          Stop
        </button>
        <button
          type="button"
          className="counter"
          onClick={()=>{setIsRunning(false) , setTime(0)}}
          
          
        >
          Reset
        </button>

      </section>

    </>
  )
}

export default App
