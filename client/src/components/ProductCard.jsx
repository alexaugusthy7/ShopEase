
import { Link } from 'react-router-dom'
import { useContext } from 'react'
import { CartContext } from '../context/CartContext'
import { WishlistContext } from '../context/WishlistContext'

function ProductCard({ product }) {
    const { addToCart } = useContext(CartContext)
    const { wishlist, toggleWishlist } = useContext(WishlistContext)

    const isWishlisted = wishlist.some(
        (item) => (item._id || item.id) === (product._id || product.id)
    )
    return (
        <div className="product-card">

            <Link to={`/products/${product._id}`}>
                <img
                    src={product.image}
                    alt={product.name}
                    className="product-image"
                />
            </Link>

            <Link
                to={`/products/${product._id}`}
                className="product-name-link"
            >
                <h3>{product.name}</h3>
            </Link>

            <p className="product-price">₹{product.price}</p>

            <p className="product-category">{product.category}</p>

            <button
                className="add-to-cart-btn"
                onClick={() => {
                    console.log('Product being added:', product)
                    addToCart(product)
                }}
            >
                Add to Cart
            </button>
            <button
                className="wishlist-btn"
                onClick={() => toggleWishlist(product)}
            >
                {isWishlisted ? '❤️ Remove from Wishlist' : '🤍 Add to Wishlist'}
            </button>

        </div>
    )
}

export default ProductCard
