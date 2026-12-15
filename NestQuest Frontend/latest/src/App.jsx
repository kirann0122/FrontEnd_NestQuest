import './App.css'
import { BrowserRouter, Navigate, Routes, Route } from 'react-router-dom'
import Register from './Register_Componenet/Register'
import Login from './LoginComponent/Login'
import OwnerDashboard from './OwnerComponent/OwnerDashboard'
import Add from './Property Components/AddProperty/Add'
import CustomerDashboard from './CustomerDashboard/CustomerDashboard'

const App = () => {
  return (
    <div>
      <div className='app-container'>
        <BrowserRouter>
          <Routes>
            <Route path='/' element={<Login />} />
            <Route path='/register' element={<Register />} />
            <Route path='/owner/dashboard' element={<OwnerDashboard />} />
            <Route
              path='/user/dashboard'
              element={<CustomerDashboard />}
            />
            <Route path='/addproperty' element={<Add />} />
            <Route path='*' element={<Navigate to='/' replace />} />
          </Routes>
        </BrowserRouter>
      </div>
    </div>
  )
}

export default App
