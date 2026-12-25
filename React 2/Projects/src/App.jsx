import { useState, useEffect } from 'react'
import './style.css'


function App() {
  const [comments, setcomments] = useState([])

  useEffect(() => {
    async function fetchData() {
      const info = await fetch("https://jsonplaceholder.typicode.com/comments")
      const data = await info.json()

      console.log(data)
      setcomments(data);
    }
    fetchData()
  }, [])



  return (
    <>
      {comments.map((comments) => {
        return <div key={comments.id} className='con'>
          <h2>Name : {comments.name}</h2>
          <p>Email : {comments.email}</p>
          <p>Description : {comments.body}</p>
        </div>
      })}
    </>
  )
}

export default App
