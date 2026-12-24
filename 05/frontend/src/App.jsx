import React from 'react'
import { useState } from 'react'
import axios from 'axios'
import { useEffect } from 'react'
const App = () => {
  const [jokes, setJokes] = useState([])

  useEffect(()=>{
    axios.get('/api/jokes')
    .then((response)=>{
      setJokes(response.data)
    })
    .catch((error)=>{
      console.log(error);
    })
  },[])
  return (
    <div>
      <h1>This is Frontend</h1>
      <p>Jokes : {jokes.length}</p>

      {jokes.map((joke)=>(
        <div key={joke.id}>
          <h3>Category {joke.category}</h3>
          <div>
            <p>{joke.question}</p>
            <p>{joke.answer}</p>
          </div>
        </div>
      ))}
    </div>
  )
}

export default App