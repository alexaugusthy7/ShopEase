
import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import API from '../services/api'
import ProductCard from '../components/ProductCard'

function Products() {
    const [searchTerm, setSearchTerm] = useState('')
    const [searchParams] = useSearchParams()

    const [selectedCategory, setSelectedCategory] = useState(
        searchParams.get('category') || 'All'
    )
    const [sortOption, setSortOption] = useState('default')
    const [products, setProducts] = useState([])

    // NEW: Loading and error states
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const response = await API.get('/products')
                setProducts(response.data)
            } catch (error) {
                console.error('Error fetching products:', error)
                setError('Failed to load products. Please try again.')
            } finally {
                setLoading(false)
            }
        }

        fetchProducts()
    }, [])

    const filteredProducts = products.filter((product) => {
        const matchesSearch =
            product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            product.category.toLowerCase().includes(searchTerm.toLowerCase())

        const matchesCategory =
            selectedCategory === 'All' ||
            product.category === selectedCategory

        return matchesSearch && matchesCategory
    })

    const sortedProducts = [...filteredProducts].sort((a, b) => {
        if (sortOption === 'price-low-high') {
            return a.price - b.price
        }

        if (sortOption === 'price-high-low') {
            return b.price - a.price
        }

        if (sortOption === 'name-a-z') {
            return a.name.localeCompare(b.name)
        }

        return 0
    })

    return (
        <div className="home-container">
            <h1>All Products</h1>
            <p>Explore our complete collection</p>

            <div className="category-filter">
                {['All', 'Mobiles', 'Electronics', 'Fashion', 'Home', 'Beauty', 'Grocery'].map((category) => (
                    <button
                        key={category}
                        className={`category-btn ${selectedCategory === category ? 'active' : ''
                            }`}
                        onClick={() => setSelectedCategory(category)}
                    >
                        {category}
                    </button>
                ))}

                <div className="sort-container">
                    <label htmlFor="sort">Sort By:</label>

                    <select
                        id="sort"
                        value={sortOption}
                        onChange={(e) => setSortOption(e.target.value)}
                    >
                        <option value="default">Recommended</option>
                        <option value="price-low-high">Price: Low to High</option>
                        <option value="price-high-low">Price: High to Low</option>
                        <option value="name-a-z">Name: A to Z</option>
                    </select>
                </div>
            </div>

            <input
                type="text"
                className="product-search"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
            />

            <div className="product-list">
                {loading ? (
                    <p>Loading products...</p>
                ) : error ? (
                    <p className="error-message">{error}</p>
                ) : sortedProducts.length > 0 ? (
                    sortedProducts.map((product) => (
                        <ProductCard
                            key={product._id}
                            product={product}
                        />
                    ))
                ) : (
                    <p className="no-products">
                        No products found !
                    </p>
                )}
            </div>
        </div>
    )
}

export default Products
