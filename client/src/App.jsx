import { useState } from 'react'
import './App.css'
import { useEffect } from 'react'

function App() {
  const [message, setMessage] = useState(null)

  useEffect(()=>{
    fetch("http://localhost:5000/api/message")
    .then((res)=> res.json())
    .then((data)=> setMessage(data.message))
    .catch((err)=>{ 
      console.error("Error etching message", err)
    })

  },[])

  return (
    <>
      <h1>Welcome to fronntend</h1>
      <p>Data: {message}</p>
    </>
  )
}

export default App
