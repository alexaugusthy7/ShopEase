
import { useParams } from 'react-router-dom'
import { useContext, useState, useEffect } from 'react'
import { CartContext } from '../context/CartContext'
import API from '../services/api'

function ProductDetails() {
    const { id } = useParams()
    const { addToCart } = useContext(CartContext)

    const [product, setProduct] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const response = await API.get(`/products/${id}`)
                setProduct(response.data)
                setLoading(false)
            } catch (error) {
                console.error('Error fetching product:', error)
                setLoading(false)
            }
        }

        fetchProduct()
    }, [id])

    // Loading state
    if (loading) {
        return <h2>Loading product...</h2>
    }

    // Product not found
    if (!product) {
        return <h2>Product not found!</h2>
    }

    return (
        <div className="product-details-container">

            <div className="product-details-image">
                <img src={product.image} alt={product.name} />
            </div>

            <div className="product-details-info">
                <h1>{product.name}</h1>

                <p className="details-category">
                    Category: {product.category}
                </p>

                <h2 className="details-price">
                    ₹{product.price}
                </h2>

                <p className="details-description">
                    {product.description}
                </p>

                <button
                    className="details-cart-btn"
                    onClick={() => {
                        console.log('Product being added:', product)
                        addToCart(product)
                    }}
                >
                    Add to Cart
                </button>
            </div>

        </div>
    )
}

export default ProductDetails
