import React from 'react'
import {Link, Outlet} from 'react-router-dom'
const Product = () => {
  return (

  

    <>
    <div className="flex items-center justify-center gap-10 p-10">
      <Link className="text-xl font-medium" to="men">Men</Link>
      <Link className="text-xl font-medium" to="women">Women</Link>
    </div>
   
    <Outlet/>
     <h2 className="absolute left-[7%] bottom-[40%]">Product Page</h2>
    </>



  )
}

export default Product