import React from 'react'
import { useCart } from '../context/CartContext'
import { Link } from 'react-router-dom'

export default function Cart(){
  const { items, removeItem, clear, totalPrice } = useCart()

  if(!items.length) return <div><p>Carrito vacío</p><Link to="/">Volver al catálogo</Link></div>

  return (
    <div>
      <h2>Tu carrito</h2>
      <ul>
        {items.map(i=>(
          <li key={i.id}>
            <img src={i.image} alt={i.title} width="60" />
            <strong>{i.title}</strong> x {i.qty} - ${i.price} c/u
            <button onClick={()=> removeItem(i.id)}>Quitar</button>
          </li>
        ))}
      </ul>
      <p>Total: ${totalPrice}</p>
      <Link to="/checkout">Finalizar compra</Link>
      <button onClick={clear}>Vaciar carrito</button>
    </div>
  )
}