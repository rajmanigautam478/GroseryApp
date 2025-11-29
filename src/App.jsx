import React from 'react'
import Navbar from './compontens/Navbar.jsx'
import Home from "./pages/Home/Hero.jsx";

import About from "./pages/About/About.jsx";
import Process from "./pages/Process/Process.jsx";
import Contact from "./pages/Contact/Contact.jsx";
import Footer from './compontens/Footer.jsx'; 


import { Routes, Route } from "react-router-dom";

const App = () => {
  return (
   <>
    <Navbar />
    <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/process" element={<Process />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer />
   </>
  )
}

export default App