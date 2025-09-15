import React, { createContext, useContext, useReducer } from 'react'

const CartContext = createContext()

const initialState = {
  items: []
}

function reducer(state, action){
  switch(action.type){
    case 'ADD_ITEM': {
      const { item, qty } = action.payload
      const exists = state.items.find(i => i.id === item.id)
      if(exists){
        return {
          ...state,
          items: state.items.map(i => i.id === item.id ? {...i, qty: i.qty + qty} : i)
        }
      }
      return {...state, items: [...state.items, {...item, qty}]}
    }
    case 'REMOVE_ITEM':
      return {...state, items: state.items.filter(i => i.id !== action.payload)}
    case 'CLEAR':
      return {...state, items: []}
    default:
      return state
  }
}

export const CartProvider = ({children}) => {
  const [state, dispatch] = useReducer(reducer, initialState)

  const addItem = (item, qty) => dispatch({type: 'ADD_ITEM', payload: {item, qty}})
  const removeItem = id => dispatch({type: 'REMOVE_ITEM', payload: id})
  const clear = () => dispatch({type: 'CLEAR'})

  const totalQty = state.items.reduce((s, i) => s + i.qty, 0)
  const totalPrice = state.items.reduce((s, i) => s + i.qty * i.price, 0)

  return (
    <CartContext.Provider value={{ items: state.items, addItem, removeItem, clear, totalQty, totalPrice }}>
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => useContext(CartContext)