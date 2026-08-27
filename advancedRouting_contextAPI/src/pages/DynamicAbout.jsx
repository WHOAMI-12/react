import React from 'react'
import {useParams} from 'react-router-dom'

const DynamicAbout = () => {
  const params = useParams();
  console.log(params)
    return (
        <>
          <h2>About : {params.id}</h2>
          <h4 className='p-10 underline'>DynamicRouting</h4>
        </>
  )
}

export default DynamicAbout