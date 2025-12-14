import react, { useEffect } from 'react'
import './App.css'
import 'bootstrap/dist/css/bootstrap.css'
import 'bootstrap/dist/js/bootstrap.bundle.js'
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import Home from './components/Home'
import Services from './components/Services'
import About from './components/About'
import Price from './components/Price'
import Contact from './components/Contact'
import Menubar from './components/Menubar'
import AOS  from 'aos'
import 'aos/dist/aos.css'


function App() {

  useEffect(()=>{
    AOS.init();
  },[])

  return (
    <>
      <BrowserRouter>
        <Menubar/>
        <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path='/feature' element={<Services/>}/>
          <Route path='/about' element={<About/>}/>
          <Route path='/pricing' element={<Price/>}/>
          <Route path='/contact' element={<Contact/>}/>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
