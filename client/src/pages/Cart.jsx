
import { useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { CartContext } from '../context/CartContext'

function Cart() {
    const { cartItems, updateQuantity, removeFromCart, clearCart } = useContext(CartContext)
    const navigate = useNavigate()

    const totalAmount = cartItems.reduce(
        (total, product) => total + product.price * product.quantity,
        0
    )

    return (
        <div className="home-container">
            <h1>Shopping Cart</h1>

            {cartItems.length === 0 ? (
                <p>Your cart is empty.</p>
            ) : (
                <div>
                    {cartItems.map((product) => (
                        <div
                            className="cart-item"
                            key={product._id ?? product.id}
                        >
                            <img
                                src={product.image}
                                alt={product.name}
                                className="product-image"
                            />

                            <div>
                                <h3>{product.name}</h3>
                                <p className="stock-info">
                                    Available stock: {product.stock}
                                </p>

                                <p className="cart-item-price">
                                    Price: ₹{product.price}
                                </p>

                                <div className="quantity-controls">
                                    <button
                                        onClick={() =>
                                            updateQuantity(
                                                product._id ?? product.id,
                                                -1
                                            )
                                        }
                                    >
                                        -
                                    </button>

                                    <span>{product.quantity}</span>

                                    <button
                                        onClick={() =>
                                            updateQuantity(
                                                product._id ?? product.id,
                                                1
                                            )
                                        }
                                    >
                                        +
                                    </button>
                                </div>

                                <p>
                                    Subtotal: ₹
                                    {product.price * product.quantity}
                                </p>

                                <button
                                    className="remove-btn"
                                    onClick={() =>
                                        removeFromCart(product._id ?? product.id)
                                    }
                                >
                                    Remove
                                </button>
                            </div>
                        </div>
                    ))}

                    <div className="cart-total">
                        <h2>Total Amount: ₹{totalAmount}</h2>

                        <button
                            className="clear-cart-btn"
                            onClick={clearCart}
                        >
                            Clear Cart
                        </button>

                        <button
                            className="checkout-btn"
                            onClick={() => navigate('/checkout')}
                        >
                            Proceed to Checkout
                        </button>
                    </div>
                </div>
            )}
        </div>
    )
}

export default Cart
