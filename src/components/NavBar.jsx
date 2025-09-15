import React from 'react'
import { Link } from 'react-router-dom'
import CartWidget from './CartWidget'

export default function NavBar(){
  return (
    <nav className="navbar">
      <div className="nav-left">
        <Link to="/" className="brand">Mi E-Shop</Link>
        <Link to="/category/cafe">Café</Link>
        <Link to="/category/bebidas">Bebidas</Link>
      </div>
      <div className="nav-right">
        <CartWidget />
      </div>
    </nav>
  )
}