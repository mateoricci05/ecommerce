import React, { useState } from 'react'
import { useCart } from '../context/CartContext'
import { createOrder } from '../services/firebaseService'

export default function CheckoutForm(){
  const { items, totalPrice, clear } = useCart()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [processing, setProcessing] = useState(false)
  const [orderId, setOrderId] = useState(null)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setProcessing(true)
    try{
      const order = {
        customer: { name, email, phone },
        items,
        total: totalPrice,
        createdAt: new Date()
      }
      const id = await createOrder(order)
      setOrderId(id)
      clear()
    }catch(err){
      console.error(err)
      alert('Error al generar la orden')
    }finally{
      setProcessing(false)
    }
  }

  if(orderId) return <div><h3>Compra realizada</h3><p>Tu id de orden: <strong>{orderId}</strong></p></div>

  if(!items.length) return <div><p>Carrito vacío</p></div>

  return (
    <form onSubmit={handleSubmit}>
      <h2>Checkout</h2>
      <input placeholder="Nombre" value={name} onChange={e=>setName(e.target.value)} required />
      <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} required />
      <input placeholder="Teléfono" value={phone} onChange={e=>setPhone(e.target.value)} required />
      <button type="submit" disabled={processing}>Confirmar compra</button>
    </form>
  )
}