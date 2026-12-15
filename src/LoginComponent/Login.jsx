import { useState } from 'react'
import './Login.css'
import api from '../services/Api'
import { Link } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'

const Login = () => {
  const navigate = useNavigate()
  const [user, setUser] = useState({
    email: '',
    password: ''
  })
  const [message, setMessage] = useState('')

  const handleChange = e => {
    const { name, value } = e.target
    setUser({
      ...user,
      [name]: value
    })
  }

  const handleSubmit = async e => {
    e.preventDefault()

    try {
      const response = await api.post('/login', user)

      if (response.status === 200) {
        const loginData = response.data.data
        const role = loginData.role?.toUpperCase()

        if (loginData.token) {
          localStorage.setItem('token', loginData.token)
        }

        if (role === 'OWNER') {
          navigate('/owner/dashboard', { replace: true })
        } else if (role === 'CUSTOMER') {
          navigate('/user/dashboard', { replace: true })
        } else if (role === 'ADMIN') {
          setMessage('Admin dashboard is not available')
        } else {
          setMessage('Unknown user role')
        }
      }
    } catch (error) {
      setMessage(
        error.response?.data?.message || 'Login failed. Please try again.'
      )
    }
    setUser({
      email: '',
      password: ''
    })
  }

  return (
    <div>
      <div className='register-container'>
        <div className='formData'>
          <form action='' onSubmit={handleSubmit}>
            <input
              onChange={handleChange}
              type='email'
              name='email'
              id=''
              value={user.email}
              placeholder='Enter your email'
            />
            <input
              onChange={handleChange}
              type='password'
              name='password'
              id=''
              value={user.password}
              placeholder='Enter your password'
            />
            <div className='btns'>
              <button type='submit'>Login</button>
              <button>
                <Link to='/register'>Register</Link>
              </button>
            </div>
            <h3>{message}</h3>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Login
