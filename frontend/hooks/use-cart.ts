import { useState } from 'react'
import { Product } from '@/lib/data'

export type CartItemType = Product & { quantity: number }

export function useCart() {
    const [items, setItems] = useState<CartItemType[]>([])

    const addItem = (product: Product) => {
        setItems(current => {
            const existing = current.find(item => item.id === product.id)
            if (existing) {
                return current.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item)
            }
            return [...current, { ...product, quantity: 1 }]
        })
    }

    const removeItem = (id: string) => {
        setItems(current => current.filter(item => item.id !== id))
    }

    const updateQuantity = (id: string, delta: number) => {
        setItems(current => {
            return current.map(item => {
                if (item.id === id) {
                    const newQty = item.quantity + delta
                    return newQty > 0 ? { ...item, quantity: newQty } : item
                }
                return item
            })
        })
    }

    const clearCart = () => setItems([])

    const total = items.reduce((acc, item) => acc + item.price * item.quantity, 0)
    const count = items.reduce((acc, item) => acc + item.quantity, 0)

    return { items, addItem, removeItem, updateQuantity, clearCart, total, count }
}
