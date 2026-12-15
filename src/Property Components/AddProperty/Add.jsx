import { useState } from 'react'
import './Add.css'
import api from '../../services/Api'

const Add = () => {
  const [property, setProperty] = useState({
    name: '',
    city: '',
    status: ''
  })
  const [message, setMessage] = useState('')

  const handleChange = e => {
    const { name, value } = e.target
    setProperty({
      ...property,
      [name]: value
    })
  }

  const handleSubmit = async e => {
    e.preventDefault()

    if(!property.status){
        alert("Select the status")
        return 
    }

    try {
      const response = await api.post('/add', property)
      setMessage(response.data.message)
    } catch (error) {
      setMessage(error.response?.data?.message)
    }
    setProperty({
      name: '',
      city: '',
      status: ''
    })
  }

  return (
    <div>
      <div className='property-container'>
        <div className='formData'>
          <form action='' onSubmit={handleSubmit}>
            <label htmlFor=''>Property name</label>
            <input
              onChange={handleChange}
              type='text'
              name='name'
              id=''
              value={property.name}
              placeholder='Enter property name'
            />
            <label htmlFor=''>City</label>
            <input
              onChange={handleChange}
              type='text'
              name='city'
              id=''
              value={property.city}
              placeholder='Enter city'
            />
            <label htmlFor=''>Property Status</label>
            <select
              onChange={handleChange}
              type='text'
              name='status'
              id=''
              value={property.status}
            >
              <option value="">Select status</option>
              <option value='ACTIVE'> Active</option>
              <option value='INACTIVE'>In-active</option>
              <option value='PENDING'>Pending</option>
            </select>

            <div className='btns'>
              <button type='submit'>Add</button>
            </div>
            <h3>{message}</h3>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Add
