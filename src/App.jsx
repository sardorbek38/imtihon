import React from 'react'
import { NavLink, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Products from './pages/Products' 
import './App.css'
import logo from "./assets/rasm.png"
import rasm from "./assets/koz.png"
import rasm1 from "./assets/rasm1.png"

const App = () => {
  return (
    <div>
      <nav>
          <img src={logo} />
          <NavLink to="/">Home</NavLink>
          <NavLink to="/products">Products</NavLink>
          <a href="">Agents</a>
          <a href="">Contact</a>
        <div className="box1">
          <img src={rasm} className="rasm" />
          <img src={rasm1} className="rasm1" />
          <div className="box">Sign up</div>
        </div>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
      </Routes>
    </div>
  );
}

export default App
