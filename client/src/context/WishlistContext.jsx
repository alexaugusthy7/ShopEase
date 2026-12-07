import { createContext, useState, useEffect } from 'react'

export const WishlistContext = createContext()

export function WishlistProvider({ children }) {
    const [wishlist, setWishlist] = useState(() => {
        const savedWishlist = localStorage.getItem('wishlist')
        return savedWishlist ? JSON.parse(savedWishlist) : []
    })

    useEffect(() => {
        localStorage.setItem('wishlist', JSON.stringify(wishlist))
    }, [wishlist])

    const toggleWishlist = (product) => {
        setWishlist((prev) => {
            const productId = product._id || product.id

            const exists = prev.some(
                (item) => (item._id || item.id) === productId
            )

            if (exists) {
                return prev.filter(
                    (item) => (item._id || item.id) !== productId
                )
            }

            return [...prev, product]
        })
    }

    return (
        <WishlistContext.Provider value={{ wishlist, toggleWishlist }}>
            {children}
        </WishlistContext.Provider>
    )
}