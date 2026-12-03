import { useState } from 'react';
import { useNavigate } from 'react-router-dom'; 
import './Login.css';

const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage('');

    try {
      const response = await fetch('http://localhost:8080/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (response.ok) {
       
        localStorage.setItem('token', data.token);
        localStorage.setItem('role', data.role);
        localStorage.setItem('name', data.name);

        setMessage(`Welcome back, ${data.name}!`);

       
        setTimeout(() => {
          if (data.role === 'OWNER') {
            navigate('/owner-dashboard');
          } else if (data.role === 'CUSTOMER') {
            navigate('/customer-dashboard');
          } else {
            navigate('/admin-dashboard');
          }
        }, 1000);

      } else {
        setMessage(typeof data === 'string' ? data : 'Login failed');
      }
    } catch (error) {
      setMessage('Server error. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="login-container">
      <form className="login-form" onSubmit={handleSubmit}>
        <h2>Login to NestQuest</h2>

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
          <label>Password</label>
          <input 
            type="password" 
            name="password" 
            placeholder="Enter your password"
            onChange={handleChange} 
            required 
          />
        </div>

        
        <div className="button-group">
          <button type="submit" className="login-btn" disabled={isLoading}>
            {isLoading ? 'Logging in...' : 'Login'}
          </button>
          
          <button 
            type="button" 
            className="register-redirect-btn" 
            onClick={() => navigate('/register')}
          >
            Register
          </button>
        </div>

        {message && <p className="error-msg">{message}</p>}
      </form>
    </div>
  );
};

export default Login;