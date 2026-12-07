
import { useLocation } from 'react-router-dom'

function OrderConfirmation() {
    const location = useLocation()
    const order = location.state

    if (!order) {
        return <h2>No order details found.</h2>
    }

    return (
        <div className="order-confirmation">

            <div className="order-success">
                <div className="success-icon">✓</div>
                <h1>Order Confirmed!</h1>

                <p>Your order has been placed successfully.</p>

                <div className="email-confirmation-message">
                    📧 Order confirmation details will be sent to your email.

                    <p>
                        Please check your inbox for your order confirmation email.
                    </p>
                </div>

                <p>Order ID: {order.savedOrder?._id}</p>
                <p>Order Status: {order.savedOrder?.status}</p>
            </div>

            <div className="order-details">

                <div className="customer-details">
                    <h3>Customer Details</h3>
                    <p><strong>Name:</strong> {order.fullName}</p>
                    <p><strong>Email:</strong> {order.email}</p>
                    <p><strong>Phone:</strong> {order.phone}</p>
                </div>

                <div className="delivery-details">
                    <h3>Delivery Address</h3>
                    <p>{order.address}</p>
                </div>

                <div className="purchased-items">
                    <h3>Items Purchased</h3>

                    {order.cartItems.map((product) => (
                        <div
                            className="purchased-product"
                            key={product._id ?? product.id}
                        >
                            <p><strong>{product.name}</strong></p>
                            <p>Quantity: {product.quantity}</p>
                            <p>Price: ₹{product.price}</p>
                            <p>Subtotal: ₹{product.price * product.quantity}</p>
                        </div>
                    ))}
                </div>

                <div className="order-total">
                    <h2>Order Total: ₹{order.totalAmount}</h2>
                </div>

            </div>
        </div>
    )
}

export default OrderConfirmation
