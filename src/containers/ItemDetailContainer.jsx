import React, { useEffect, useState } from 'react'
import ItemDetail from '../presentation/ItemDetail'
import { useParams } from 'react-router-dom'
import { getProduct } from '../services/firebaseService'

export default function ItemDetailContainer(){
  const { id } = useParams()
  const [item, setItem] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(()=>{
    setLoading(true)
    getProduct(id).then(p=>{
      setItem(p)
    }).finally(()=>setLoading(false))
  }, [id])

  if(loading) return <p>Loading item...</p>
  if(!item) return <p>Producto no encontrado</p>

  return <ItemDetail item={item} />
}