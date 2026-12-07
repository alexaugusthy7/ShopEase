
import { createContext, useState, useEffect } from 'react'

export const CartContext = createContext()

export function CartProvider({ children }) {
    const [cartItems, setCartItems] = useState(() => {
        const savedCart = localStorage.getItem('cart')
        return savedCart ? JSON.parse(savedCart) : []
    })

    useEffect(() => {
        localStorage.setItem('cart', JSON.stringify(cartItems))
    }, [cartItems])

    // Add product to cart
    const addToCart = (product) => {
        const productId = product._id ?? product.id

        // Check stock availability
        if (product.stock <= 0) {
            alert('This product is out of stock!')
            return
        }

        const existingProduct = cartItems.find(
            (item) => (item._id ?? item.id) === productId
        )

        if (existingProduct) {
            // Prevent quantity from exceeding stock
            if (existingProduct.quantity >= product.stock) {
                alert('Maximum available stock reached!')
                return
            }

            setCartItems((prevItems) =>
                prevItems.map((item) =>
                    (item._id ?? item.id) === productId
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                )
            )
        } else {
            setCartItems((prevItems) => [
                ...prevItems,
                { ...product, quantity: 1 }
            ])
        }
    }

    // Update product quantity
    const updateQuantity = (productId, amount) => {
        setCartItems((prevItems) =>
            prevItems
                .map((item) => {
                    if ((item._id ?? item.id) !== productId) {
                        return item
                    }

                    const newQuantity = item.quantity + amount

                    if (newQuantity > item.stock) {
                        alert('Maximum available stock reached!')
                        return item
                    }

                    return { ...item, quantity: newQuantity }
                })
                .filter((item) => item.quantity > 0)
        )
    }

    // Remove product from cart
    const removeFromCart = (productId) => {
        setCartItems((prevItems) =>
            prevItems.filter(
                (item) => (item._id ?? item.id) !== productId
            )
        )
    }

    // Clear cart
    const clearCart = () => {
        setCartItems([])
    }

    return (
        <CartContext.Provider
            value={{
                cartItems,
                addToCart,
                updateQuantity,
                removeFromCart,
                clearCart
            }}
        >
            {children}
        </CartContext.Provider>
    )
}
