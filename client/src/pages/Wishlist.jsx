import { useContext } from 'react'
import { Link } from 'react-router-dom'
import { WishlistContext } from '../context/WishlistContext'
import { CartContext } from '../context/CartContext'

function Wishlist() {
    const { wishlist, toggleWishlist } = useContext(WishlistContext)
    const { addToCart } = useContext(CartContext)

    if (wishlist.length === 0) {
        return (
            <div className="wishlist-page">
                <h1>My Wishlist ❤️</h1>
                <p>Your wishlist is empty.</p>
                <Link to="/products">Explore Products</Link>
            </div>
        )
    }

    return (
        <div className="wishlist-page">
            <h1>My Wishlist ❤️</h1>

            <div className="product-grid">
                {wishlist.map((product) => (
                    <div className="product-card" key={product._id || product.id}>
                        <Link to={`/products/${product._id || product.id}`}>
                            <img
                                src={product.image}
                                alt={product.name}
                                className="product-image"
                            />
                            <h3>{product.name}</h3>
                        </Link>

                        <p className="product-price">₹{product.price}</p>

                        <button
                            className="add-to-cart-btn"
                            onClick={() => addToCart(product)}
                        >
                            Add to Cart
                        </button>

                        <button
                            className="wishlist-btn"
                            onClick={() => toggleWishlist(product)}
                        >
                            ❤️ Remove from Wishlist
                        </button>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Wishlist