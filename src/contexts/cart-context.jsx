"use client"

import { useSession } from "next-auth/react"
import { createContext, useContext, useState, useEffect } from "react"

const CartContext = createContext(undefined)

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([])
  const { data } = useSession()
  const isNewUser = data?.user ? new Date().getTime() - new Date(data.user.createdAt).getTime() < 1000 * 60 * 60 * 24 * 7 : false

  useEffect(() => {
    const savedCart = localStorage.getItem("cart")
    if (savedCart) {
      setCart(JSON.parse(savedCart))
    }
  }, [])

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart))
  }, [cart])

  const addToCart = (item) => {

    setCart((prevCart) => {
      const existingItem = prevCart.find((cartItem) => {
        return cartItem._id === item._id && cartItem.color === item.color && cartItem.storage === item.storage
      })

      if (existingItem) {
        return prevCart.map((cartItem) =>
          cartItem._id === item._id ? { ...cartItem, quantity: cartItem.quantity + item.quantity, price: isNewUser ? Math.floor(item.price * 0.9) : item.price } : cartItem
        )
      }
      return [...prevCart, { ...item, quantity: item.quantity, price: isNewUser ? Math.floor(item.price * 0.9) : item.price }]
    })
  }

  const removeFromCart = (itemToDel) => {
    setCart((prevCart) => prevCart.filter((item) => {
      return item._id !== itemToDel._id || item.color !== itemToDel.color || item.storage !== itemToDel.storage
    }))
  }

  const clearCart = () => {
    setCart([])
  }

  const getCartTotal = () => {
    if (isNewUser) {
      return cart.reduce((total, item) => total + Math.floor(item.price * 0.9) * item.quantity, 0)
    }
    return cart.reduce((total, item) => total + item.price * item.quantity, 0)
  }

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, clearCart, getCartTotal }}>
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => {
  const context = useContext(CartContext)
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider")
  }
  return context
}

