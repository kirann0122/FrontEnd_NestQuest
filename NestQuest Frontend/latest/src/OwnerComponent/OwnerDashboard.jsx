import './OwnerDashboard.css'
import { Link } from 'react-router-dom'

function OwnerDashboard () {
  return (
    <div>
      <div className='owner-container'>
        <div className='icon'>
          <i class='fa-regular fa-house'></i>
          <div className='text'>
            <h3>NestQuest</h3>
            <h6>Owner portal</h6>
          </div>
        </div>

        <div className='sidebar'>
          <Link to='/addproperty'> Add Property</Link>
        </div>
      </div>
    </div>
  )
}

export default OwnerDashboard
