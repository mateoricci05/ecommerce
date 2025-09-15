import React, { useEffect, useState } from 'react'
import ItemList from '../presentation/ItemList'
import { useParams } from 'react-router-dom'
import { getProducts } from '../services/firebaseService'

export default function ItemListContainer(){
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const { categoryId } = useParams()

  useEffect(()=>{
    setLoading(true)
    getProducts(categoryId).then(products=>{
      setItems(products)
    }).finally(()=>setLoading(false))
  }, [categoryId])

  if(loading) return <p>Loading products...</p>
  if(!items.length) return <p>No hay productos en esta categoría.</p>

  return <ItemList items={items} />
}