import { useState } from 'react'

import './App.css'

const handleSubmit = (e)=>{
  e.preventDefault();
  console.log("form submitted");

}

function App() {
 
  
  return(
    <>
    <form onSubmit={(e)=>{
      handleSubmit(e)
    }}> 

      <input type="text" placeholder="enter input "></input>
      <button>Click</button>
    </form>
    </>
  )
           
}

export default App
