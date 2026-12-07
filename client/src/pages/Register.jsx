
import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import API from '../services/api'

function Register() {
    const navigate = useNavigate()
    const location = useLocation()

    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [message, setMessage] = useState('')

    const handleSubmit = async (e) => {
        e.preventDefault()

        try {
            const response = await API.post('/users/register', {
                name,
                email,
                password
            })

            setMessage(response.data.message)

            setName('')
            setEmail('')
            setPassword('')

            navigate('/login', {
                state: location.state,
                replace: true
            })

        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                'Registration failed. Please try again.'
            )
        }
    }

    return (
        <div className="register-page">
            <h1>Create Account</h1>

            {message && <p>{message}</p>}

            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Full Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />

                <input
                    type="email"
                    placeholder="Email Address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                <button type="submit">Register</button>
            </form>
        </div>
    )
}

export default Register
