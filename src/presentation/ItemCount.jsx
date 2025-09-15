import React, { useState } from 'react'

export default function ItemCount({stock, initial = 1, onAdd}){
  const [qty, setQty] = useState(initial)

  const increment = () => setQty(q => Math.min(q+1, stock))
  const decrement = () => setQty(q => Math.max(q-1, 1))

  return (
    <div className="item-count">
      <button onClick={decrement} disabled={qty<=1}>-</button>
      <span>{qty}</span>
      <button onClick={increment} disabled={qty>=stock}>+</button>
      <button onClick={()=> onAdd(qty)} disabled={stock<=0}>Agregar al carrito</button>
      {stock<=0 && <p>Producto sin stock</p>}
    </div>
  )
}