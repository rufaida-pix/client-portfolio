import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Portfolio from '../Pages/Portfolio'
import Contact from '../Pages/Contact'
import Home from '../Pages/Home'
import Header from '../components/Header'
import About from '../Pages/About'
import Pages from '../Pages'
import Footer from '../components/Footer'
import Projects from '../Pages/Projects'


const Routing = () => {
  return (
<>
<Header/>
<Routes>
          <Route path="/" element={<Pages />} />

    <Route path='/' element={<Home/>} />
    <Route path='/about' element={<About/>}/>
    <Route path='/contact' element={<Contact/>} />
    <Route path='/portfolio' element={<Portfolio/>} />
    <Route path='/projects' element={<Projects/>}/>
</Routes>
<Footer/>
</>
  )
}

export default Routing
