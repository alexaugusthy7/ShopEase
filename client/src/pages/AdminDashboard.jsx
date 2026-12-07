
import { useState, useEffect } from 'react'
import API from '../services/api'
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer
} from 'recharts'

function AdminDashboard() {
    const [activeSection, setActiveSection] = useState('overview')

    const [orders, setOrders] = useState([])
    const [products, setProducts] = useState([])
    const [users, setUsers] = useState([])

    const [orderSearch, setOrderSearch] = useState('')
    const [orderStatusFilter, setOrderStatusFilter] = useState('All')
    const [paymentFilter, setPaymentFilter] = useState('All')
    const [selectedOrder, setSelectedOrder] = useState(null)

    const [newProduct, setNewProduct] = useState({
        name: '',
        description: '',
        price: '',
        image: '',
        category: '',
        stock: ''
    })

    const [editingProduct, setEditingProduct] = useState(null)

    // Revenue calculations
    const totalRevenue = orders
        .filter((order) => order.paymentStatus === 'paid')
        .reduce(
            (total, order) => total + Number(order.totalAmount || 0),
            0
        )

    const monthlyRevenue = orders
        .filter((order) => order.paymentStatus === 'paid')
        .reduce((acc, order) => {
            const month = new Date(order.createdAt).toLocaleString('en-IN', {
                month: 'short',
                year: 'numeric'
            })

            acc[month] = (acc[month] || 0) + Number(order.totalAmount || 0)

            return acc
        }, {})

    const monthlyChartData = Object.entries(monthlyRevenue).map(
        ([month, revenue]) => ({
            month,
            revenue
        })
    )

    // Order filters
    const filteredOrders = orders.filter((order) => {
        const search = orderSearch.toLowerCase()

        const customerName = (
            order.customerName || order.fullName || ''
        ).toLowerCase()

        const email = (order.email || '').toLowerCase()

        const matchesSearch =
            customerName.includes(search) || email.includes(search)

        const matchesStatus =
            orderStatusFilter === 'All' ||
            order.status === orderStatusFilter

        const matchesPayment =
            paymentFilter === 'All' ||
            order.paymentMethod === paymentFilter

        return matchesSearch && matchesStatus && matchesPayment
    })

    const recentOrders = [...orders]
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        .slice(0, 5)

    // Fetch admin data
    useEffect(() => {
        const fetchAdminData = async () => {
            try {
                const [ordersResponse, productsResponse, usersResponse] =
                    await Promise.all([
                        API.get('/orders'),
                        API.get('/products'),
                        API.get('/users')
                    ])

                setOrders(ordersResponse.data)
                setProducts(productsResponse.data)
                setUsers(usersResponse.data)
            } catch (error) {
                console.error('Admin data fetch error:', error)
            }
        }

        fetchAdminData()
    }, [])

    // Add product
    const handleAddProduct = async (e) => {
        e.preventDefault()

        try {
            const response = await API.post('/products', {
                ...newProduct,
                price: Number(newProduct.price),
                stock: Number(newProduct.stock)
            })

            setProducts((prev) => [...prev, response.data.product])

            setNewProduct({
                name: '',
                description: '',
                price: '',
                image: '',
                category: '',
                stock: ''
            })

            alert('Product added successfully!')
        } catch (error) {
            console.error('Add product error:', error)
            alert('Failed to add product')
        }
    }

    // Update product
    const handleUpdateProduct = async (e) => {
        e.preventDefault()

        try {
            const response = await API.put(
                `/products/${editingProduct._id}`,
                {
                    ...editingProduct,
                    price: Number(editingProduct.price),
                    stock: Number(editingProduct.stock)
                }
            )

            setProducts((prevProducts) =>
                prevProducts.map((product) =>
                    product._id === editingProduct._id
                        ? response.data.product
                        : product
                )
            )

            setEditingProduct(null)
            alert('Product updated successfully!')
        } catch (error) {
            console.error('Update product error:', error)
            alert('Failed to update product')
        }
    }

    // Delete product
    const handleDeleteProduct = async (product) => {
        const confirmDelete = window.confirm(
            `Are you sure you want to delete ${product.name}?`
        )

        if (!confirmDelete) return

        try {
            await API.delete(`/products/${product._id}`)

            setProducts((prev) =>
                prev.filter((item) => item._id !== product._id)
            )

            alert('Product deleted successfully!')
        } catch (error) {
            console.error('Delete product error:', error)
            alert('Failed to delete product')
        }
    }

    // Delete user
    const handleDeleteUser = async (user) => {
        const confirmDelete = window.confirm(
            `Are you sure you want to delete ${user.name}?`
        )

        if (!confirmDelete) return

        try {
            await API.delete(`/users/${user._id}`)

            setUsers((prev) =>
                prev.filter((item) => item._id !== user._id)
            )

            alert('User deleted successfully!')
        } catch (error) {
            console.error('Delete user error:', error)
            alert(error.response?.data?.message || 'Failed to delete user')
        }
    }

    // Update order status
    const handleOrderStatusChange = async (order, newStatus) => {
        try {
            const response = await API.put(
                `/orders/${order._id}/status`,
                { status: newStatus }
            )

            setOrders((prevOrders) =>
                prevOrders.map((item) =>
                    item._id === order._id ? response.data.order : item
                )
            )

            setSelectedOrder((current) =>
                current?._id === order._id ? response.data.order : current
            )

            alert('Order status updated successfully!')
        } catch (error) {
            console.error('Status update error:', error)
            alert('Failed to update order status')
        }
    }

    // Export filtered orders to CSV
    const exportOrdersToCSV = () => {
        const headers = [
            'Order ID',
            'Customer',
            'Email',
            'Amount',
            'Payment Method',
            'Payment Status',
            'Order Status'
        ]

        const rows = filteredOrders.map((order) => [
            order._id,
            order.customerName || order.fullName || '',
            order.email || '',
            order.totalAmount,
            order.paymentMethod,
            order.paymentStatus,
            order.status
        ])

        const escapeCSV = (value) =>
            `"${String(value ?? '').replace(/"/g, '""')}"`

        const csvContent = [headers, ...rows]
            .map((row) => row.map(escapeCSV).join(','))
            .join('\n')

        const blob = new Blob([csvContent], {
            type: 'text/csv;charset=utf-8;'
        })

        const url = URL.createObjectURL(blob)
        const link = document.createElement('a')

        link.href = url
        link.download = 'ShopEase_Orders.csv'
        link.click()

        URL.revokeObjectURL(url)
    }

    const sectionTitles = {
        overview: 'Dashboard Overview',
        products: 'Product Management',
        users: 'User Management',
        orders: 'Order Management'
    }

    return (
        <div className="admin-layout">

            {/* SIDEBAR */}
            <aside className="admin-sidebar">
                <h2 className="admin-logo">ShopEase</h2>
                <p className="admin-sidebar-label">ADMIN PANEL</p>

                <nav className="admin-navigation">
                    <button
                        className={activeSection === 'overview' ? 'active' : ''}
                        onClick={() => setActiveSection('overview')}
                    >
                        <span>📊</span> Overview
                    </button>

                    <button
                        className={activeSection === 'products' ? 'active' : ''}
                        onClick={() => setActiveSection('products')}
                    >
                        <span>📦</span> Products
                    </button>

                    <button
                        className={activeSection === 'users' ? 'active' : ''}
                        onClick={() => setActiveSection('users')}
                    >
                        <span>👥</span> Users
                    </button>

                    <button
                        className={activeSection === 'orders' ? 'active' : ''}
                        onClick={() => setActiveSection('orders')}
                    >
                        <span>🛒</span> Orders
                    </button>
                </nav>

                <div className="admin-sidebar-footer">
                    <p>ShopEase Admin</p>
                    <small>Management Panel</small>
                </div>
            </aside>

            {/* MAIN CONTENT */}
            <main className="admin-main">

                <header className="admin-topbar">
                    <div>
                        <h1>{sectionTitles[activeSection]}</h1>
                        <p>Welcome to your ShopEase admin panel</p>
                    </div>
                    <span className="admin-topbar-badge">Administrator</span>
                </header>

                {/* OVERVIEW SECTION */}
                {activeSection === 'overview' && (
                    <section className="admin-content">

                        <div className="admin-stats">
                            <div className="stat-card">
                                <span className="stat-icon">🛒</span>
                                <h3>Total Orders</h3>
                                <p>{orders.length}</p>
                            </div>

                            <div className="stat-card">
                                <span className="stat-icon">📦</span>
                                <h3>Total Products</h3>
                                <p>{products.length}</p>
                            </div>

                            <div className="stat-card">
                                <span className="stat-icon">👥</span>
                                <h3>Total Users</h3>
                                <p>{users.length}</p>
                            </div>

                            <div className="stat-card">
                                <span className="stat-icon">💰</span>
                                <h3>Total Revenue</h3>
                                <p>₹{totalRevenue.toLocaleString('en-IN')}</p>
                            </div>
                        </div>

                        <div className="admin-overview-grid">

                            <div className="admin-panel revenue-panel">
                                <h2>Monthly Revenue</h2>

                                {monthlyChartData.length === 0 ? (
                                    <p>No revenue data available.</p>
                                ) : (
                                    <div className="admin-chart">
                                        <ResponsiveContainer width="100%" height={300}>
                                            <BarChart data={monthlyChartData}>
                                                <CartesianGrid strokeDasharray="3 3" />
                                                <XAxis dataKey="month" />
                                                <YAxis />
                                                <Tooltip
                                                    formatter={(value) =>
                                                        `₹${Number(value).toLocaleString('en-IN')}`
                                                    }
                                                />
                                                <Bar
                                                    dataKey="revenue"
                                                    fill="#2874f0"
                                                    radius={[6, 6, 0, 0]}
                                                />
                                            </BarChart>
                                        </ResponsiveContainer>
                                    </div>
                                )}
                            </div>

                            <div className="admin-panel revenue-summary">
                                <h2>Revenue Summary</h2>

                                {Object.entries(monthlyRevenue).length === 0 ? (
                                    <p>No revenue data available.</p>
                                ) : (
                                    Object.entries(monthlyRevenue).map(
                                        ([month, revenue]) => (
                                            <div className="revenue-item" key={month}>
                                                <span>{month}</span>
                                                <strong>
                                                    ₹{revenue.toLocaleString('en-IN')}
                                                </strong>
                                            </div>
                                        )
                                    )
                                )}
                            </div>

                        </div>

                        <div className="admin-panel">
                            <div className="admin-section-heading">
                                <h2>Recent Orders</h2>
                                <button onClick={() => setActiveSection('orders')}>
                                    View All Orders
                                </button>
                            </div>

                            {recentOrders.length === 0 ? (
                                <p>No recent orders found.</p>
                            ) : (
                                <div className="admin-table-wrapper">
                                    <table className="admin-table">
                                        <thead>
                                            <tr>
                                                <th>Order ID</th>
                                                <th>Customer</th>
                                                <th>Amount</th>
                                                <th>Payment</th>
                                                <th>Status</th>
                                            </tr>
                                        </thead>

                                        <tbody>
                                            {recentOrders.map((order) => (
                                                <tr key={order._id}>
                                                    <td>{order._id.slice(-6).toUpperCase()}</td>
                                                    <td>
                                                        {order.customerName || order.fullName}
                                                    </td>
                                                    <td>
                                                        ₹{Number(order.totalAmount).toLocaleString('en-IN')}
                                                    </td>
                                                    <td>{order.paymentMethod}</td>
                                                    <td>
                                                        <span className="order-status-badge">
                                                            {order.status}
                                                        </span>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            )}
                        </div>
                    </section>
                )}

                {/* PRODUCTS SECTION */}
                {activeSection === 'products' && (
                    <section className="admin-content">

                        <div className="admin-panel">
                            <h2>Add New Product</h2>

                            <form className="admin-product-form" onSubmit={handleAddProduct}>
                                <input
                                    type="text"
                                    placeholder="Product Name"
                                    value={newProduct.name}
                                    onChange={(e) =>
                                        setNewProduct({
                                            ...newProduct,
                                            name: e.target.value
                                        })
                                    }
                                    required
                                />

                                <input
                                    type="number"
                                    placeholder="Price"
                                    value={newProduct.price}
                                    onChange={(e) =>
                                        setNewProduct({
                                            ...newProduct,
                                            price: e.target.value
                                        })
                                    }
                                    min="0"
                                    required
                                />

                                <input
                                    type="text"
                                    placeholder="Image URL"
                                    value={newProduct.image}
                                    onChange={(e) =>
                                        setNewProduct({
                                            ...newProduct,
                                            image: e.target.value
                                        })
                                    }
                                    required
                                />

                                <input
                                    type="text"
                                    placeholder="Category"
                                    value={newProduct.category}
                                    onChange={(e) =>
                                        setNewProduct({
                                            ...newProduct,
                                            category: e.target.value
                                        })
                                    }
                                    required
                                />

                                <input
                                    type="number"
                                    placeholder="Stock"
                                    value={newProduct.stock}
                                    onChange={(e) =>
                                        setNewProduct({
                                            ...newProduct,
                                            stock: e.target.value
                                        })
                                    }
                                    min="0"
                                    required
                                />

                                <textarea
                                    placeholder="Product Description"
                                    value={newProduct.description}
                                    onChange={(e) =>
                                        setNewProduct({
                                            ...newProduct,
                                            description: e.target.value
                                        })
                                    }
                                    required
                                />

                                <button type="submit">Add Product</button>
                            </form>
                        </div>

                        {editingProduct && (
                            <div className="admin-panel">
                                <h2>Edit Product</h2>

                                <form className="admin-product-form" onSubmit={handleUpdateProduct}>
                                    <input
                                        type="text"
                                        placeholder="Product Name"
                                        value={editingProduct.name}
                                        onChange={(e) =>
                                            setEditingProduct({
                                                ...editingProduct,
                                                name: e.target.value
                                            })
                                        }
                                        required
                                    />

                                    <input
                                        type="number"
                                        placeholder="Price"
                                        value={editingProduct.price}
                                        onChange={(e) =>
                                            setEditingProduct({
                                                ...editingProduct,
                                                price: e.target.value
                                            })
                                        }
                                        min="0"
                                        required
                                    />

                                    <input
                                        type="text"
                                        placeholder="Image URL"
                                        value={editingProduct.image}
                                        onChange={(e) =>
                                            setEditingProduct({
                                                ...editingProduct,
                                                image: e.target.value
                                            })
                                        }
                                        required
                                    />

                                    <input
                                        type="text"
                                        placeholder="Category"
                                        value={editingProduct.category}
                                        onChange={(e) =>
                                            setEditingProduct({
                                                ...editingProduct,
                                                category: e.target.value
                                            })
                                        }
                                        required
                                    />

                                    <input
                                        type="number"
                                        placeholder="Stock"
                                        value={editingProduct.stock}
                                        onChange={(e) =>
                                            setEditingProduct({
                                                ...editingProduct,
                                                stock: e.target.value
                                            })
                                        }
                                        min="0"
                                        required
                                    />

                                    <textarea
                                        placeholder="Description"
                                        value={editingProduct.description}
                                        onChange={(e) =>
                                            setEditingProduct({
                                                ...editingProduct,
                                                description: e.target.value
                                            })
                                        }
                                        required
                                    />

                                    <button type="submit">Save Changes</button>
                                    <button
                                        type="button"
                                        className="admin-cancel-button"
                                        onClick={() => setEditingProduct(null)}
                                    >
                                        Cancel
                                    </button>
                                </form>
                            </div>
                        )}

                        <div className="admin-panel">
                            <h2>Manage Products ({products.length})</h2>

                            <div className="admin-product-grid">
                                {products.map((product) => (
                                    <div className="admin-product-card" key={product._id}>
                                        <img
                                            src={product.image}
                                            alt={product.name}
                                        />

                                        <div className="admin-product-card-info">
                                            <h3>{product.name}</h3>
                                            <p>₹{Number(product.price).toLocaleString('en-IN')}</p>
                                            <span>Stock: {product.stock}</span>

                                            <div className="admin-product-actions">
                                                <button
                                                    onClick={() =>
                                                        setEditingProduct({ ...product })
                                                    }
                                                >
                                                    Edit
                                                </button>

                                                <button
                                                    className="admin-delete-button"
                                                    onClick={() =>
                                                        handleDeleteProduct(product)
                                                    }
                                                >
                                                    Delete
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>
                )}

                {/* USERS SECTION */}
                {activeSection === 'users' && (
                    <section className="admin-content">
                        <div className="admin-panel">
                            <h2>Manage Users ({users.length})</h2>

                            {users.length === 0 ? (
                                <p>No users available.</p>
                            ) : (
                                <div className="admin-table-wrapper">
                                    <table className="admin-table">
                                        <thead>
                                            <tr>
                                                <th>Name</th>
                                                <th>Email</th>
                                                <th>Role</th>
                                                <th>Joined</th>
                                                <th>Action</th>
                                            </tr>
                                        </thead>

                                        <tbody>
                                            {users.map((user) => (
                                                <tr key={user._id}>
                                                    <td>{user.name}</td>
                                                    <td>{user.email}</td>
                                                    <td>{user.role}</td>
                                                    <td>
                                                        {user.createdAt
                                                            ? new Date(user.createdAt).toLocaleDateString()
                                                            : 'N/A'}
                                                    </td>
                                                    <td>
                                                        <button
                                                            className="admin-delete-button"
                                                            onClick={() =>
                                                                handleDeleteUser(user)
                                                            }
                                                        >
                                                            Delete
                                                        </button>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            )}
                        </div>
                    </section>
                )}

                {/* ORDERS SECTION */}
                {activeSection === 'orders' && (
                    <section className="admin-content">
                        <div className="admin-panel">
                            <div className="admin-section-heading">
                                <h2>All Orders ({filteredOrders.length})</h2>
                                <button
                                    className="admin-export-button"
                                    onClick={exportOrdersToCSV}
                                >
                                    Export Orders to CSV
                                </button>
                            </div>

                            <div className="admin-order-filters">
                                <input
                                    type="text"
                                    placeholder="Search by customer name or email..."
                                    value={orderSearch}
                                    onChange={(e) => setOrderSearch(e.target.value)}
                                />

                                <select
                                    value={orderStatusFilter}
                                    onChange={(e) =>
                                        setOrderStatusFilter(e.target.value)
                                    }
                                >
                                    <option value="All">All Orders</option>
                                    <option value="Pending">Pending</option>
                                    <option value="Processing">Processing</option>
                                    <option value="Shipped">Shipped</option>
                                    <option value="Delivered">Delivered</option>
                                    <option value="Cancelled">Cancelled</option>
                                </select>

                                <select
                                    value={paymentFilter}
                                    onChange={(e) =>
                                        setPaymentFilter(e.target.value)
                                    }
                                >
                                    <option value="All">All Payment Methods</option>
                                    <option value="cod">Cash on Delivery</option>
                                    <option value="razorpay">Razorpay</option>
                                </select>
                            </div>

                            {filteredOrders.length === 0 ? (
                                <p>No matching orders found.</p>
                            ) : (
                                <div className="admin-table-wrapper">
                                    <table className="admin-table">
                                        <thead>
                                            <tr>
                                                <th>Order ID</th>
                                                <th>Customer</th>
                                                <th>Email</th>
                                                <th>Amount</th>
                                                <th>Payment</th>
                                                <th>Payment Status</th>
                                                <th>Order Status</th>
                                                <th>Action</th>
                                            </tr>
                                        </thead>

                                        <tbody>
                                            {filteredOrders.map((order) => (
                                                <tr key={order._id}>
                                                    <td>{order._id.slice(-6).toUpperCase()}</td>
                                                    <td>
                                                        {order.customerName || order.fullName}
                                                    </td>
                                                    <td>{order.email}</td>
                                                    <td>
                                                        ₹{Number(order.totalAmount).toLocaleString('en-IN')}
                                                    </td>
                                                    <td>{order.paymentMethod}</td>
                                                    <td>{order.paymentStatus}</td>
                                                    <td>
                                                        <select
                                                            value={order.status}
                                                            onChange={(e) =>
                                                                handleOrderStatusChange(
                                                                    order,
                                                                    e.target.value
                                                                )
                                                            }
                                                        >
                                                            <option value="Pending">Pending</option>
                                                            <option value="Processing">Processing</option>
                                                            <option value="Shipped">Shipped</option>
                                                            <option value="Delivered">Delivered</option>
                                                            <option value="Cancelled">Cancelled</option>
                                                        </select>
                                                    </td>
                                                    <td>
                                                        <button
                                                            onClick={() =>
                                                                setSelectedOrder(order)
                                                            }
                                                        >
                                                            View Details
                                                        </button>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            )}
                        </div>

                        {selectedOrder && (
                            <div className="admin-panel admin-order-details">
                                <div className="admin-section-heading">
                                    <h2>Order Details</h2>
                                    <button
                                        className="admin-cancel-button"
                                        onClick={() => setSelectedOrder(null)}
                                    >
                                        Close Details
                                    </button>
                                </div>

                                <p><strong>Order ID:</strong> {selectedOrder._id}</p>
                                <p>
                                    <strong>Customer:</strong>{' '}
                                    {selectedOrder.customerName || selectedOrder.fullName}
                                </p>
                                <p><strong>Email:</strong> {selectedOrder.email}</p>
                                <p><strong>Phone:</strong> {selectedOrder.phone}</p>
                                <p><strong>Address:</strong> {selectedOrder.address}</p>

                                <h3>Ordered Products</h3>

                                {selectedOrder.products?.map((item, index) => (
                                    <div className="admin-order-product" key={index}>
                                        <span>{item.name}</span>
                                        <span>Qty: {item.quantity}</span>
                                        <strong>
                                            ₹{Number(item.price).toLocaleString('en-IN')}
                                        </strong>
                                    </div>
                                ))}

                                <h3>Payment Information</h3>
                                <p>
                                    <strong>Payment Method:</strong>{' '}
                                    {selectedOrder.paymentMethod}
                                </p>
                                <p>
                                    <strong>Payment Status:</strong>{' '}
                                    {selectedOrder.paymentStatus}
                                </p>
                                <p>
                                    <strong>Order Status:</strong>{' '}
                                    {selectedOrder.status}
                                </p>
                                <h3>
                                    Total Amount: ₹
                                    {Number(selectedOrder.totalAmount).toLocaleString('en-IN')}
                                </h3>
                            </div>
                        )}
                    </section>
                )}
            </main>
        </div>
    )
}

export default AdminDashboard
