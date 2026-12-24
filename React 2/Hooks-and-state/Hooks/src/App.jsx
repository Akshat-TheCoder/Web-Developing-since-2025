import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>The count is {count}</div>
      <button onClick={()=>{setCount(Math.floor(Math.random*10)+count)}}>Update count</button>
    </>
  )
}

export default App
