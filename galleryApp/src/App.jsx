import React from 'react'
import axios from "axios";
import { useState } from 'react'
import { useEffect } from 'react'

const App = () => {

  const [List, setList] = useState([])

  const [Index, setIndex] = useState(1);



  let printData = <h1 className='text-gray-400 absolute top-1/2 text-lg'>loading......</h1>

  const callData = async () => {
    const response = await axios.get(`https://picsum.photos/v2/list?page=${Index + 2}&limit=10`)
    const data = response.data


    setList(data)

    console.log(List)
  }

  useEffect(() => {
    callData()
  }, [Index]);

  if (List.length > 0) {
    printData = List.map((elem, idx) => {
      return (
      

          <div key={idx} className="h-44 w-46 rounded-xl bg-white mx-2 my-2">
          <a href={elem.url} target="_blank" className="">
          <img className="h-full w-full object-cover rounded-xl" src={elem.download_url} alt=""></img>
          </a>
          <h3 className="text-white">{elem.author}</h3>
        </div>
        


      )
    })
  }

  return (
    <>
      <div className="bg-black h-screen p-10 relative">
        <h1 className='text-white ml-[43%] text-2xl font-bold font-serif'>Frame Stack</h1>
        <div className="flex flex-wrap gap-x-3 gap-y-5 items-center justify-evenly pt-6">
          {printData}
        </div>

        <div className='absolute bottom-8 left-[30%] flex gap-8 items-center justify-center w-[40%]'>
          <button
           style={Index==1?{opacity:'0.5' , pointerEvents:'none'}:{opacity:'1'}}
           className=' bg-amber-400 h-10 w-20 cursor-pointer active:scale-110 transition-transform ease-in-out rounded font-semibold'
            onClick={() => {

              if (Index == 1) {
                return;

              }
              setIndex(Index - 1)
              setList([])
            }}>Prev</button>
          <h3 className="text-white text-lg">Page - {Index}</h3>
          <button className="bg-amber-400 h-10 w-20 cursor-pointer active:scale-110 transition-transform ease-in-out rounded font-semibold "
            onClick={() => {
              setIndex(Index + 1)
              setList([])
            }}>Next</button>
        </div>

      </div>
    </>
  )
}

export default App