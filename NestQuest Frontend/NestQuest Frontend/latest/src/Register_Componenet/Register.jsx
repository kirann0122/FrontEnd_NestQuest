
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Register.css';

const Register = () => {

  const [selectedRole, setSelectedRole] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    role: ''
  });

  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRoleSelect = (role) => {
    setSelectedRole(role);
    setFormData({ ...formData, role: role });
    setMessage('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setIsLoading(true);
    setMessage('Registering...');

    try {
      const response = await fetch('http://localhost:8080/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (response.ok) {
        setMessage(`Success: ${data.message || 'Registration successful!'}`);

        setTimeout(() => {
          navigate('/');
        }, 2000);

      } else {
        setMessage(`Error: ${typeof data === 'string' ? data : JSON.stringify(data)}`);
      }

    } catch (error) {
      setMessage('Server error. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="register-container">

      {!selectedRole ? (

        <div className="role-screen">

          <h1>Welcome to NestQuest</h1>
          <p>How would you like to join us?</p>

          <div className="role-options">

            <div
              className="role-option"
              onClick={() => handleRoleSelect('CUSTOMER')}
            >
              <h2>Customer</h2>
              <p>Find and book your perfect PG.</p>
              <button type="button">Continue as Customer</button>
            </div>

            <div
              className="role-option"
              onClick={() => handleRoleSelect('OWNER')}
            >
              <h2>Owner</h2>
              <p>Manage and list your PG properties.</p>
              <button type="button">Continue as Owner</button>
            </div>

          </div>

          <button
            className="back-btn"
            type="button"
            onClick={() => navigate('/')}
          >
            Back to Login
          </button>

        </div>

      ) : (

        <form className="register-form" onSubmit={handleSubmit}>

          <h2>{selectedRole === 'CUSTOMER' ? 'Customer Registration' : 'Owner Registration'}</h2>

          <p className="selected-role">
            Registering as {selectedRole === 'CUSTOMER' ? 'Customer' : 'Owner'}
          </p>

          <div className="input-group">
            <label>Name</label>
            <input
              type="text"
              name="name"
              placeholder="Enter your name"
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-group">
            <label>Email</label>
            <input
              type="email"
              name="email"
              placeholder="john@example.com"
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-group">
            <label>Phone</label>
            <input
              type="text"
              name="phone"
              placeholder="9876543210"
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-group">
            <label>Password</label>
            <input
              type="password"
              name="password"
              placeholder="Minimum 8 characters"
              onChange={handleChange}
              required
              minLength="8"
            />
          </div>

          <div className="button-group">

            <button
              type="submit"
              className="register-btn"
              disabled={isLoading}
            >
              {isLoading ? 'Registering...' : 'Register'}
            </button>

            <button
              type="button"
              className="back-btn"
              onClick={() => {
                setSelectedRole('');
                setMessage('');
              }}
            >
              Back
            </button>

          </div>

          {message && (
            <p className={message.includes('Error') ? 'error-msg' : 'success-msg'}>
              {message}
            </p>
          )}

        </form>

      )}

    </div>
  );
};

export default Register;
