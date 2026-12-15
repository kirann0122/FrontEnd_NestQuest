import React, { useState } from 'react'
import './Register.css'
import axios from 'axios'
import api from '../services/Api'
import { Link } from 'react-router-dom'

const Register = () => {
  const [user, setUser] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    role: ''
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
      const response = await api.post('/register', user)
      setMessage(response.data.message)
    } catch (error) {
      setMessage(error.response?.data?.message)
    }
    setUser({
      name: '',
      email: '',
      phone: '',
      password: '',
      role: ''
    })
  }

  return (
    <div>
      <div className='register-container'>
        <div className='formData'>
          <form action='' onSubmit={handleSubmit}>
            <input
              onChange={handleChange}
              type='text'
              name='name'
              id=''
              value={user.name}
              placeholder='Enter your Full Name'
            />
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
              type='tel'
              name='phone'
              id=''
              value={user.phone}
              placeholder='Enter your phone number'
            />
            <input
              onChange={handleChange}
              type='password'
              name='password'
              id=''
              value={user.password}
              placeholder='Enter your password'
            />
            <select
              onChange={handleChange}
              type='text'
              name='role'
              id=''
              value={user.role}
            >
              <option value=''>Select role</option>
              <option value='OWNER'>Owner</option>
              <option value='CUSTOMER'>Tenant</option>
            </select>
            <div className='btns'>
              <button type='submit'>Register</button>
              <button>
                <Link to='/'>Login</Link>
              </button>
            </div>
            <h3>{message}</h3>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Register
