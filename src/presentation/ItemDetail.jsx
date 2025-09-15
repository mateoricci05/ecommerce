import React, { useState } from 'react'
import ItemCount from './ItemCount'
import { useCart } from '../context/CartContext'
import { Link } from 'react-router-dom'

export default function ItemDetail({item}){
  const [added, setAdded] = useState(false)
  const { addItem } = useCart()

  const handleAdd = (qty) => {
    addItem(item, qty)
    setAdded(true)
  }

  return (
    <div className="item-detail">
      <img src={item.image} alt={item.title} />
      <div className="info">
        <h2>{item.title}</h2>
        <p>{item.description}</p>
        <p>Precio: ${item.price}</p>
        <p>Stock: {item.stock}</p>

        {!added ? (
          <ItemCount stock={item.stock} initial={1} onAdd={handleAdd} />
        ) : (
          <div className="after-add">
            <Link to="/cart">Ir al carrito</Link>
            <Link to="/">Seguir comprando</Link>
          </div>
        )}
      </div>
    </div>
  )
}