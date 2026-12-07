
import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import API from '../services/api'
import ProductCard from '../components/ProductCard'

function Home() {
    const [products, setProducts] = useState([])
    const [loading, setLoading] = useState(true)

    const categories = [
        'Mobiles',
        'Electronics',
        'Fashion',
        'Home',
        'Beauty',
        'Grocery'
    ]

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const response = await API.get('/products')
                setProducts(response.data.slice(0, 4))
            } catch (error) {
                console.error('Error fetching featured products:', error)
            } finally {
                setLoading(false)
            }
        }

        fetchProducts()
    }, [])

    return (
        <div className="home-container">
            <h1>Welcome to ShopEase</h1>
            <p>Your one-stop shop for everything you need.</p>

            <div className="categories">
                <h2>Shop by Category</h2>

                <div className="category-list">
                    {categories.map((category, index) => (
                        <Link
                            to={`/products?category=${encodeURIComponent(category)}`}
                            className="category-card"
                            key={index}
                        >
                            {category}
                        </Link>
                    ))}
                </div>
            </div>

            <div className="featured-products">
                <h2>Featured Products</h2>

                <div className="product-list">
                    {loading ? (
                        <p>Loading featured products...</p>
                    ) : products.length > 0 ? (
                        products.map((product) => (
                            <ProductCard
                                key={product._id}
                                product={product}
                            />
                        ))
                    ) : (
                        <p>No featured products available.</p>
                    )}
                </div>

                <Link to="/products" className="view-all-btn">
                    View All Products
                </Link>
            </div>
        </div>
    )
}

export default Home
