import { useState, useContext } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext'
import API from '../services/api'

function Login() {
    const { login } = useContext(AuthContext)

    const navigate = useNavigate()
    const location = useLocation()

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [message, setMessage] = useState('')

    const handleSubmit = async (e) => {
        e.preventDefault()

        try {
            const response = await API.post('/users/login', {
                email,
                password
            })

            login(response.data.user, response.data.token)

            setMessage('Login successful!')

            const redirectTo = location.state?.from || '/'

            navigate(redirectTo, { replace: true })

        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                error.message ||
                'Something went wrong'
            )
        }
    }

    return (
        <div className="login-page">
            <h1>Login to ShopEase</h1>

            <form onSubmit={handleSubmit}>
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

                <button type="submit">Login</button>

                {message && <p>{message}</p>}

                <p>
                    Don't have an account?{' '}
                    <span
                        onClick={() => navigate('/register', {
                            state: location.state
                        })}
                        style={{
                            color: '#2874f0',
                            cursor: 'pointer',
                            fontWeight: 'bold'
                        }}
                    >
                        Register here
                    </span>
                </p>
            </form>
        </div>
    )
}

export default Login