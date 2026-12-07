
import { Link } from 'react-router-dom'
import { useState } from 'react'
import API from '../services/api'

function Footer() {
    const [contact, setContact] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    })

    const handleChange = (e) => {
        setContact({
            ...contact,
            [e.target.name]: e.target.value
        })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()

        try {
            const response = await API.post('/contact', contact)

            alert(response.data.message)

            setContact({
                name: '',
                email: '',
                subject: '',
                message: ''
            })

        } catch (error) {
            alert(
                error.response?.data?.message ||
                'Failed to send message. Please try again.'
            )
        }
    }
    return (
        <footer className="shopease-footer">

            <div className="footer-container">

                {/* About ShopEase */}
                <div className="footer-section footer-about">
                    <h2>ShopEase</h2>
                    <p>
                        Your one-stop shop for everything you need.
                        Discover amazing products at great prices
                        and enjoy a smooth shopping experience.
                    </p>

                    <div className="footer-social">
                        <a href="https://facebook.com" target="_blank" rel="noreferrer">Facebook</a>
                        <a href="https://instagram.com" target="_blank" rel="noreferrer">Instagram</a>
                        <a href="https://twitter.com" target="_blank" rel="noreferrer">Twitter</a>
                    </div>
                </div>

                {/* Quick Links */}
                <div className="footer-section">
                    <h3>Quick Links</h3>
                    <Link to="/">Home</Link>
                    <Link to="/products">Products</Link>
                    <Link to="/cart">Shopping Cart</Link>
                    <Link to="/wishlist">Wishlist</Link>
                    <Link to="/my-orders">My Orders</Link>
                </div>

                {/* Customer Service */}
                <div className="footer-section">
                    <h3>Customer Service</h3>
                    <a href="#contact">Contact Us</a>
                    <a href="#contact">Help & Support</a>
                    <a href="#contact">FAQs</a>
                    <a href="#contact">Shipping Information</a>
                    <a href="#contact">Returns & Refunds</a>
                </div>

                {/* Categories */}
                <div className="footer-section">
                    <h3>Shop Categories</h3>
                    <Link to="/products?category=Mobiles">Mobiles</Link>
                    <Link to="/products?category=Electronics">Electronics</Link>
                    <Link to="/products?category=Fashion">Fashion</Link>
                    <Link to="/products?category=Home">Home</Link>
                    <Link to="/products?category=Beauty">Beauty</Link>
                </div>

                {/* Contact Form */}
                <div className="footer-section footer-contact" id="contact">
                    <h3>Contact Us</h3>
                    <p>Have a question? Send us a message.</p>

                    <form onSubmit={handleSubmit}>
                        <input
                            type="text"
                            name="name"
                            placeholder="Your Name"
                            value={contact.name}
                            onChange={handleChange}
                            required
                        />

                        <input
                            type="email"
                            name="email"
                            placeholder="Your Email"
                            value={contact.email}
                            onChange={handleChange}
                            required
                        />

                        <input
                            type="text"
                            name="subject"
                            placeholder="Subject"
                            value={contact.subject}
                            onChange={handleChange}
                            required
                        />

                        <textarea
                            name="message"
                            placeholder="Your Message"
                            value={contact.message}
                            onChange={handleChange}
                            required
                        />

                        <button type="submit">
                            Send Message
                        </button>
                    </form>
                </div>

            </div>

            {/* Footer Bottom */}
            <div className="footer-bottom">
                <p>
                    © {new Date().getFullYear()} ShopEase.
                    All Rights Reserved.
                </p>

                <p>
                    Made with ❤️ for a better shopping experience.
                </p>
            </div>

        </footer>
    )
}

export default Footer
