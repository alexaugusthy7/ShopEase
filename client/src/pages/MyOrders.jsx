import { useState, useEffect } from 'react'
import API from '../services/api'

function MyOrders() {
    const [orders, setOrders] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const response = await API.get('/orders/my-orders')
                setOrders(response.data)
            } catch (error) {
                console.error('Error fetching orders:', error)
            } finally {
                setLoading(false)
            }
        }

        fetchOrders()
    }, [])

    if (loading) {
        return <h2>Loading orders...</h2>
    }

    return (
        <div className="home-container">
            <h1>My Orders</h1>

            {orders.length === 0 ? (
                <p>You haven't placed any orders yet.</p>
            ) : (
                orders.map((order) => (
                    <div className="cart-item" key={order._id}>
                        <div>
                            <h3>Order #{order._id.slice(-6)}</h3>

                            <p>
                                Date: {new Date(order.createdAt).toLocaleDateString()}
                            </p>

                            <p>Total: ₹{order.totalAmount}</p>

                            <p>
                                Status:{' '}
                                <span className={`order-status ${order.status?.toLowerCase()}`}>
                                    {order.status}
                                </span>
                            </p>

                            <h4>Products:</h4>

                            {order.products.map((product, index) => (
                                <p key={index}>
                                    {product.name} × {product.quantity}
                                </p>
                            ))}
                        </div>
                    </div>
                ))
            )}
        </div>
    )
}

export default MyOrders