  import React from 'react'
  import {Routes,Route} from 'react-router-dom'

  import Home from './pages/Home.jsx'
  import About from './pages/About.jsx'
  import Contact from './pages/Contact.jsx'
  import Product from './pages/Product.jsx'
  import Men from './pages/Men.jsx'
  import Women from './pages/Women.jsx'
  import PageNotFound from './pages/PageNotFound.jsx'

  import DynamicAbout from './pages/DynamicAbout.jsx'
  import Navbar from './components/Navbar.jsx'
const App = () => {
  return (
    <>
   <div className=''>
     <Navbar />
     
   </div>
   

    <Routes>
      <Route path="/" element={<Home />}></Route>
      <Route path="/about" element={<About />}></Route>
      <Route path='/about/:id' element = {<DynamicAbout />} />
      <Route path="/contact" element={<Contact />}></Route>
      <Route path="/product" element={<Product />}>
        <Route path="men" element={<Men />} />
        <Route path="women" element={<Women />} />
      </Route>
      <Route path="*" element={<PageNotFound />}></Route>
    </Routes>


    </>
  )
}

export default App