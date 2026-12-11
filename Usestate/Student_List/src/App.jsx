import { useState } from 'react'
import './App.css'

function App() {
  const [student, setStudent] = useState(['raksha' , 'ranjan' , 'rakshan'])
  const [name , setName] = useState("")
    return (
    <>
      <section id="center">
       
       <label>Enter the Student Name to add</label>
        <input type='text' value={name} onChange={(e)=>setName(e.target.value)} ></input>
        <button
          type="button"
          className="counter"
          onClick={()=>{
            if (name.trim() !== "") {
               setStudent(student => [...student, name.trim()])
               setName("")
            }
          }
          }

        
        >
          Add Student
        </button>

       <ul>
  {student.map((value, index) => (
    <li key={index}>{value}</li>
  ))}
</ul>

      </section>

    </>
  )
}

export default App
