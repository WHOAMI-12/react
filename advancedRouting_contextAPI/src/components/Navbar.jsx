import React from 'react'
import {Link} from 'react-router-dom'
import { ThemeContextData } from '../Context/ThemeContext'
import {useContext} from 'react'

const Navbar = () => {

  const [theme,setTheme] = useContext(ThemeContextData)

 if(theme=='light'){
    return (
     <div className="">
 
    <div className="light">
    <h1 className="text-2xl font-bold">Websiteee</h1>
    <div className="flex items-center gap-6 ">
      <Link to="/" className="text-lg font-semibold">Home</Link>
      <Link to="/about" className="text-lg font-semibold">About</Link>
      <Link to="/product" className="text-lg font-semibold">Product</Link>
      <Link to="/contact" className="text-lg font-semibold">Contact</Link>
      <span className='text-xl font-medium'>theme: {theme}</span>
    </div>
    </div>
     <button className=' ml-[90%] m-2 bg-amber-500 rounded p-2 cursor-pointer active:scale-105 '
     onClick = {()=>{
        theme=='light'?setTheme('dark'):setTheme('light')
     }}
     >Change Theme</button>
     
   </div>
    )
 }

  else if(theme=='dark'){
    return (
     <div className="">
 
    <div className="dark">
    <h1 className="text-2xl font-bold">Websiteee</h1>
    <div className="flex items-center gap-6 ">
      <Link to="/" className="text-lg font-semibold">Home</Link>
      <Link to="/about" className="text-lg font-semibold">About</Link>
      <Link to="/product" className="text-lg font-semibold">Product</Link>
      <Link to="/contact" className="text-lg font-semibold">Contact</Link>
      <span className='text-xl font-medium'>theme: {theme}</span>
    </div>
    </div>
     <button className=' ml-[90%] m-2 bg-amber-500 rounded p-2 cursor-pointer active:scale-105 '
     onClick = {()=>{
        theme=='light'?setTheme('dark'):setTheme('light')
     }}
     >Change Theme</button>
     
   </div>
    )
 }
}

export default Navbar