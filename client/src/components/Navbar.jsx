
import { Link, useLocation } from 'react-router-dom'
import { useContext } from 'react'
import { AuthContext } from '../context/AuthContext'
import { CartContext } from '../context/CartContext'
import { WishlistContext } from '../context/WishlistContext'

function Navbar() {
    const { cartItems } = useContext(CartContext)
    const { user, logout } = useContext(AuthContext)
    const { wishlist } = useContext(WishlistContext)
    const location = useLocation()

    const isActive = (path) => {
        return location.pathname === path ? 'active' : ''
    }

    return (
        <nav className="navbar">

            {/* Logo */}
            <Link to="/" className="nav-brand">
                <span className="brand-icon">🛍️</span>
                <span>Shop<span>Ease</span></span>
            </Link>

            {/* Navigation Links */}
            <div className="nav-menu">

                <Link to="/" className={`nav-link ${isActive('/')}`}>
                    Home
                </Link>

                <Link
                    to="/products"
                    className={`nav-link ${isActive('/products')}`}
                >
                    Products <span className="nav-arrow">⌄</span>
                </Link>

                <Link
                    to="/wishlist"
                    className={`nav-link ${isActive('/wishlist')}`}
                >
                    <span className="nav-icon">♥</span>
                    Wishlist
                    <span className="nav-count">{wishlist.length}</span>
                </Link>

                {user && (
                    <Link
                        to="/my-orders"
                        className={`nav-link ${isActive('/my-orders')}`}
                    >
                        <span className="nav-icon">▣</span>
                        My Orders
                    </Link>
                )}

                {user?.role === 'admin' && (
                    <Link
                        to="/admin"
                        className={`nav-link ${isActive('/admin')}`}
                    >
                        Admin
                    </Link>
                )}

                <Link
                    to="/cart"
                    className={`nav-link ${isActive('/cart')}`}
                >
                    <span className="nav-icon">🛒</span>
                    Cart
                    <span className="nav-count">{cartItems.length}</span>
                </Link>

            </div>

            {/* User Actions */}
            <div className="nav-user">

                {user ? (
                    <>
                        <span className="nav-welcome">
                            Welcome, {user.name}
                        </span>

                        <button
                            className="nav-auth-button"
                            onClick={logout}
                        >
                            Logout
                        </button>
                    </>
                ) : (
                    <>
                        <span className="nav-user-icon">👤</span>

                        <Link to="/login" className="nav-auth-button">
                            Login / Register
                        </Link>
                    </>
                )}

            </div>

        </nav>
    )
}

export default Navbar
