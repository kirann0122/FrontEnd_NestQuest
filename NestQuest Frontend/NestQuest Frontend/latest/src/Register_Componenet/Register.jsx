import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Register.css';

const ROLES = {
  CUSTOMER: {
    label: 'Customer',
    tagline: 'Find and book your perfect PG.',
    namePlaceholder: 'Enter your name',
    emailPlaceholder: 'john@example.com',
  },
  OWNER: {
    label: 'Owner',
    tagline: 'Manage and list your PG properties.',
    namePlaceholder: 'Enter owner name',
    emailPlaceholder: 'owner@example.com',
  },
};

const EMPTY_FORM = { name: '', email: '', phone: '', password: '' };

const getStrength = (password) => {
  if (password.length < 8) return { level: 1, text: 'Too short' };
  const extras = [/[A-Z]/, /\d/, /[^A-Za-z0-9]/].filter((r) => r.test(password)).length;
  return extras >= 2 ? { level: 3, text: 'Strong' } : { level: 2, text: 'Okay' };
};

const Register = () => {
  const [selectedRole, setSelectedRole] = useState('');
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [showPassword, setShowPassword] = useState(false);
  const [status, setStatus] = useState({ type: '', text: '' });
  const [isLoading, setIsLoading] = useState(false);

  const navigate = useNavigate();
  const redirectTimer = useRef(null);

  // Cancel the pending redirect if the user leaves this page first
  useEffect(() => () => clearTimeout(redirectTimer.current), []);

  const isLocked = isLoading || status.type === 'success';
  const role = ROLES[selectedRole];
  const strength = getStrength(formData.password);

  const handleChange = (e) => {
    const { name, value } = e.target;
    const cleaned = name === 'phone' ? value.replace(/\D/g, '').slice(0, 10) : value;
    setFormData((prev) => ({ ...prev, [name]: cleaned }));
  };

  const handleRoleSelect = (key) => {
    setSelectedRole(key);
    setStatus({ type: '', text: '' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setStatus({ type: '', text: '' });

    try {
      const response = await fetch('http://localhost:8080/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, role: selectedRole }),
      });

      // The server may reply with JSON or with plain text
      const raw = await response.text();
      let data = raw;
      try {
        data = JSON.parse(raw);
      } catch {
        // keep the plain text
      }
      const serverText = typeof data === 'string' ? data : data?.message;

      if (response.ok) {
        setStatus({ type: 'success', text: serverText || 'Registration successful!' });
        redirectTimer.current = setTimeout(() => navigate('/'), 2000);
      } else {
        setStatus({ type: 'error', text: serverText || 'Registration failed.' });
      }
    } catch {
      setStatus({ type: 'error', text: 'Server error. Please try again.' });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="register-container">
      <h1>Welcome to NestQuest</h1>
      <p className="subtitle">How would you like to join us?</p>

      <div className="tree">
        <div className="names" role="radiogroup" aria-label="Register as">
          {Object.entries(ROLES).map(([key, item]) => (
            <label key={key} className={`name ${selectedRole === key ? 'active' : ''}`}>
              <input
                type="radio"
                name="role"
                value={key}
                checked={selectedRole === key}
                onChange={() => handleRoleSelect(key)}
                disabled={isLocked}
              />
              {item.label}
            </label>
          ))}
        </div>

        {role ? (
          // key replays the line and form animations when the role changes
          <div key={selectedRole} className="connected">
            <svg className="branch" viewBox="0 0 60 104" aria-hidden="true">
              <path
                pathLength="1"
                d={selectedRole === 'CUSTOMER'
                  ? 'M0 22 H18 Q30 22 30 34 V40 Q30 52 42 52 H60'
                  : 'M0 82 H18 Q30 82 30 70 V64 Q30 52 42 52 H60'}
              />
            </svg>

            <form className="register-form" onSubmit={handleSubmit}>
            <h2>{role.label} Registration</h2>

            <div className="input-group">
              <label htmlFor="name">Name</label>
              <input
                id="name"
                type="text"
                name="name"
                autoComplete="name"
                placeholder={role.namePlaceholder}
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="input-group">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                type="email"
                name="email"
                autoComplete="email"
                placeholder={role.emailPlaceholder}
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="input-group">
              <label htmlFor="phone">Phone</label>
              <input
                id="phone"
                type="tel"
                name="phone"
                inputMode="numeric"
                autoComplete="tel-national"
                placeholder="9876543210"
                pattern="[0-9]{10}"
                title="Enter a 10-digit phone number"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </div>

            <div className="input-group">
              <label htmlFor="password">Password</label>
              <div className="password-field">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  autoComplete="new-password"
                  placeholder="Minimum 8 characters"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  minLength="8"
                />
                <button type="button" onClick={() => setShowPassword((v) => !v)}>
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
              {formData.password && (
                <div className={`strength level-${strength.level}`}>
                  <div className="strength-bar" />
                  <span>{strength.text}</span>
                </div>
              )}
            </div>

            <button type="submit" className="register-btn" disabled={isLocked}>
              {isLoading ? 'Registering...' : `Register as ${role.label}`}
            </button>

            {status.text && (
              <p
                className={status.type === 'error' ? 'error-msg' : 'success-msg'}
                role="status"
              >
                {status.text}
              </p>
            )}
          </form>
          </div>
        ) : (
          <p className="hint">Select Customer or Owner to see the form.</p>
        )}
      </div>

      <button className="back-btn" type="button" onClick={() => navigate('/')}>
        Back to Login
      </button>
    </div>
  );
};

export default Register;
