import React from 'react'
import Slider from './slider.jsx'
import Services from './Services.jsx'
import Menubar from './Menubar.jsx'
import About from './About.jsx'
import Price from './Price.jsx'
import Contact from './Contact.jsx'
import MyCompany from './MyCompany.jsx'
import Footer from './Footer.jsx'


function Home() {
  return (
    <div>
        <Slider/>
        <Menubar/>
        <Services/>
        <About/>
        <Price/>
        <Contact/>
        <MyCompany/>
        <Footer/>
    </div>
  )
}

export default Home
