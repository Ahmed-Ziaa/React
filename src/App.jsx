import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import Header from './components/Header'
import './components/Header.css';
import Footer from './components/Footer'
import Home from './components/pages/Home'
import Shop from './components/pages/Shop';
import Cart from './components/pages/Cart';
// import Login from './components/auth/Login';
// import state from './components/pages/state';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
// import State from './components/pages/state'
// import UseEffects from './components/pages/UseEffects'
import Login from './components/auth/Login'
import Register from './components/auth/Register'
import Contact from './components/pages/Contact'
import About from './components/pages/About'
import { CartProvider } from './contexts/CartContext'


function App() {
  
  let siteName = "Ecomerce Bigi Store";


  return (
  <>  
     <CartProvider>
      <BrowserRouter>
       <Header title={siteName} />
        
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/shop' element={<Shop />} />
          <Route path='/cart' element={<Cart />} />
          <Route path='/login' element={<Login />} />
          {/* <Route path='/state' element={<State />} /> */}
          {/* <Route path='/effect' element={<UseEffects />} /> */}
          <Route path='/Contact' element={<Contact/>} />
           <Route path="/Login" element={<Login />} />
        <Route path="/Register" element={<Register />} />
          <Route path="/about" element={<About />} />
          <Route path="/Cart" element={<Cart />} />
        </Routes>

        <Footer title={siteName} />
      </BrowserRouter>
   </CartProvider>
</>

    
  )
}


export default App
