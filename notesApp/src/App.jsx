import React from 'react'
import {useState} from 'react'


const App = () => {

  const [heading,setHeading] = useState("");
  const [data,setData] = useState("");

  const handleHeading= (e)=>{
  setHeading(e.target.value)
  } 

  const handleData= (e)=>{
  setData(e.target.value)
  }


  const [notes,setNotes] = useState([]);

  const handleSubmit = (e)=>{
      e.preventDefault();
      let dup_notes = [...notes];
      dup_notes.push({"heading":heading,"data":data});
      setNotes(dup_notes)
      setHeading('')
      setData('')
      
  }

  const deleteNote = (i)=>{

      const dup_notes = [...notes]
      dup_notes.splice(i,1)
      setNotes(dup_notes)
  }

  const editNote = (i)=>{
    const dup_notes = [...notes]
    console.log(dup_notes[i])
  
    const new_heading = prompt("enter new heading...")
    dup_notes[i].heading = new_heading
    const new_data = prompt("enter new data...")
    dup_notes[i].data = new_data
    setNotes(dup_notes)
  }

  return (
    <>
    <div className="lg:h-screen bg-black text-white lg:flex
    w-fit lg:w-full ">
     
     
       <form className=" bg-black p-10 lg:flex flex-col text-white w-1/2 "
        onSubmit={(e)=>{  handleSubmit(e)
       }}>

         <h1 className="p-5 text-3xl">Notes heading...</h1>
        <input type='text' 
        className="h-20 w-90 p-5  text-white bg-gray-700 m-5 rounded-2xl" 
        placeholder="type here..." 
        value={heading}   onChange={(e)=>{handleHeading(e)}}></input>
          
        <h1 className="p-5 text-2xl">Details here...</h1>
        <textarea className="h-40 w-100 p-3 text-white bg-gray-700 m-5 resize-none rounded-2xl" 
        placeholder="text here..."
        value={data}
        onChange = {(e)=>{handleData(e)}}
        ></textarea>

        
        <button className="h-20 w-70 bg-pink-300 rounded-2xl m-5 mt-20" >Add Notes...</button>
    
       
       

       </form>
     
     
      <div className="flex flex-wrap lg:flex-col lg:w-1/2 w-full lg:border-l border-pink-400 overflow-auto scrollbar-none justify-center items-start">

       {
        notes.map((elem,i)=>{

          return(
             <div key={i} className="p-3 h-70 w-50 m-10 bg-purple-400 rounded-2xl relative" >

                <h1 className="text-black text-xl leading-tight font-semibold mb-2">{elem.heading}</h1>
                <span className="block w-full h-3/4 text-gray-700 font-medium text-lg leading-tight wrap-break-words overflow-auto scrollbar-none">{elem.data}</span>

                <button className="absolute bottom-5 right-3 h-8 w-20 bg-red-500 rounded-full text-xs"
                onClick={()=>{
                  deleteNote(i)
                }}
                >Delete Note</button>

                <button className="absolute bottom-5 left-3 h-8 w-20 bg-blue-600 rounded-full text-xs"
                onClick={()=>{
                editNote(i)
              
                }}
                >Edit Note</button>
             </div>
          )
        })
       }
      </div>

      
       
    </div>

 
    </>
  )
}

export default App