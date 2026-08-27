import React from 'react'
import { Link, Route, Routes } from 'react-router-dom'



const About = () => {
  return (
    <h1>About</h1>
  )
}

const Contact = () => {
  return (
   <h1>Contact</h1>
  )
}

const Home = () => {
  return (
       <h1>Home</h1>
  )
}

const Product = () => {
  return (
    <h1>Product</h1>
  )
}

const App = () => {
  return (
    <>
     <div className="navbar">
      <h1>Websiteee...</h1>
    <div className="links">
     <Link className="Home" to="/">Home</Link>
     <Link className="contact" to="/contact">Contact</Link>
      <Link className="About" to="/about">About</Link>
      <Link className="Product" to="/product">Product</Link>
    </div>
     </div>

     <Routes>
      <Route path="/" element={<Home/>}></Route>
      <Route path="/about" element={<About/>}></Route>
      <Route path="/contact" element={<Contact/>}></Route>
      <Route path="/product" element={<Product/>}></Route>

     </Routes>
    </>
  )
}

export default App