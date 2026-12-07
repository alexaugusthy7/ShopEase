
import { useContext, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { CartContext } from '../context/CartContext'
import API from '../services/api'

function loadRazorpayScript() {
    return new Promise((resolve) => {
        const script = document.createElement('script')

        script.src = 'https://checkout.razorpay.com/v1/checkout.js'

        script.onload = () => resolve(true)
        script.onerror = () => resolve(false)

        document.body.appendChild(script)
    })
}

function Checkout() {
    const { cartItems, clearCart } = useContext(CartContext)
    const navigate = useNavigate()

    const [fullName, setFullName] = useState('')
    const [email, setEmail] = useState('')
    const [phone, setPhone] = useState('')
    const [address, setAddress] = useState('')
    const [paymentMethod, setPaymentMethod] = useState('razorpay')

    const totalAmount = cartItems.reduce(
        (total, product) => total + product.price * product.quantity,
        0
    )

    // STEP 1: Validate checkout details
    const validateCheckout = () => {
        if (fullName.trim().length < 3) {
            alert('Full name must contain at least 3 characters')
            return false
        }

        if (!email.includes('@') || !email.includes('.')) {
            alert('Please enter a valid email address')
            return false
        }

        if (!/^[6-9]\d{9}$/.test(phone)) {
            alert('Please enter a valid 10-digit phone number')
            return false
        }

        if (address.trim().length < 10) {
            alert('Please enter a valid delivery address')
            return false
        }

        if (cartItems.length === 0) {
            alert('Your cart is empty!')
            return false
        }

        return true
    }

    // STEP 2: Prepare products
    const getOrderProducts = () => {
        console.log('Cart product IDs:', cartItems.map(product => ({
            id: product.id,
            _id: product._id,
            name: product.name
        })))
        return cartItems.map((product) => ({
            productId: product._id ?? product.id,
            name: product.name,
            price: product.price,
            quantity: product.quantity
        }))
    }

    // STEP 3: Save order
    const saveOrder = async (paymentStatus, paymentId = null) => {
        const response = await API.post('/orders', {
            fullName,
            email,
            phone,
            address,
            products: getOrderProducts(),
            totalAmount,
            paymentMethod,
            paymentStatus,
            paymentId
        })

        navigate('/order-confirmation', {
            state: {
                fullName,
                email,
                phone,
                address,
                cartItems,
                totalAmount,
                savedOrder: response.data.order
            }
        })

        clearCart()
    }

    // STEP 4: Cash on Delivery
    const handleCOD = async () => {
        try {
            await saveOrder('pending')
        } catch (error) {
            console.error('COD order error:', error)
            alert('Failed to place your order. Please try again.')
        }
    }

    // STEP 5: Razorpay payment
    const handleRazorpay = async () => {
        try {
            const scriptLoaded = await loadRazorpayScript()

            if (!scriptLoaded) {
                alert('Razorpay SDK failed to load. Please check your internet connection.')
                return
            }

            const response = await API.post('/payments/create-order', {
                amount: totalAmount
            })

            const razorpayOrder = response.data.order

            const options = {
                key: import.meta.env.VITE_RAZORPAY_KEY_ID,
                amount: razorpayOrder.amount,
                currency: razorpayOrder.currency,
                name: 'ShopEase',
                description: 'Order Payment',
                order_id: razorpayOrder.id,

                prefill: {
                    name: fullName,
                    email: email,
                    contact: phone
                },

                theme: {
                    color: '#2874f0'
                },

                handler: async function (paymentResponse) {
                    try {
                        await API.post(
                            '/payments/verify-payment',
                            paymentResponse
                        )

                        await saveOrder(
                            'paid',
                            paymentResponse.razorpay_payment_id
                        )
                    } catch (error) {
                        console.error('Payment verification error:', error)
                        alert('Payment verification failed. Please contact support before retrying.')
                    }
                }
            }

            const razorpay = new window.Razorpay(options)
            razorpay.open()

        } catch (error) {
            console.error('Razorpay error:', error)
            alert('Unable to start payment. Please try again.')
        }
    }

    // STEP 6: Select payment method
    const handlePlaceOrder = async () => {
        if (!validateCheckout()) {
            return
        }

        if (paymentMethod === 'cod') {
            await handleCOD()
        } else {
            await handleRazorpay()
        }
    }

    return (
        <div className="checkout-container">
            <h1>Checkout</h1>

            <div className="checkout-form">
                <h2>Delivery Details</h2>

                <input
                    type="text"
                    placeholder="Full Name"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                />

                <input
                    type="email"
                    placeholder="Email Address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                <input
                    type="tel"
                    placeholder="Phone Number"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                />

                <textarea
                    placeholder="Delivery Address"
                    rows="4"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                />

                <div className="payment-method">
                    <h2>Select Payment Method</h2>

                    <label>
                        <input
                            type="radio"
                            name="payment"
                            value="razorpay"
                            checked={paymentMethod === 'razorpay'}
                            onChange={(e) => setPaymentMethod(e.target.value)}
                        />
                        Online Payment (Razorpay)
                    </label>

                    <label>
                        <input
                            type="radio"
                            name="payment"
                            value="cod"
                            checked={paymentMethod === 'cod'}
                            onChange={(e) => setPaymentMethod(e.target.value)}
                        />
                        Cash on Delivery
                    </label>
                </div>

                <button
                    className="place-order-btn"
                    onClick={handlePlaceOrder}
                >
                    Place Order
                </button>
            </div>

            <div className="checkout-summary">
                <h2>Order Summary</h2>

                {cartItems.map((product) => (
                    <div
                        key={product._id ?? product.id}
                        className="checkout-item"
                    >
                        <p>{product.name}</p>

                        <p>
                            {product.quantity} × ₹{product.price}
                        </p>

                        <p>
                            ₹{product.price * product.quantity}
                        </p>
                    </div>
                ))}

                <h3>Total Amount: ₹{totalAmount}</h3>
            </div>
        </div>
    )
}

export default Checkout
