import React from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

export default function CartWidget(){
  const { totalQty } = useCart()
  return (
    <Link to="/cart" className="cart-widget" aria-label="Ver carrito">
      <span className="cart-icon">🛒</span>
      <span className="cart-count">{totalQty}</span>
    </Link>
  )
}