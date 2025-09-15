import React from 'react'
import Item from './Item'

export default function ItemList({items}){
  return (
    <div className="item-list">
      {items.map(it=> <Item key={it.id} item={it} />)}
    </div>
  )
}