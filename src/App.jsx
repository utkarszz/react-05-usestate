import React, { useState } from 'react'

const App = () => {
  const [a, setA] = useState(20)
  const [username, setUsername] = useState('Utkarsh')
  const [users, setUsers] = useState([10,20,30,40])
  
  function changeA(){
    setA(55)
    setUsername('Utk---')
    setUsers([90,80,70])
  }


  return (
    <div>
      <h1>Value of 'a' is {a} <br/> value of user is {username}<br/> array{users}</h1>
      <button onClick={changeA}>Click</button>
      
    </div>
  )
}

export default App
