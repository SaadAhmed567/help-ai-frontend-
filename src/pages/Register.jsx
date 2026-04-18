import { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import Navbar from '../components/Navbar';

const Register = () => {
  const [formData, setFormData] = useState({ name: '', email: '', password: '', role: 'Both' });
  const { register } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await register(formData.name, formData.email, formData.password, formData.role);
      navigate('/onboarding');
    } catch (error) {
      console.error('Registration Error:', error);
      const msg = error.response?.data?.message || error.message || 'Registration failed.';
      alert('Registration Error: ' + msg);
    }
  };

  return (
    <>
      <Navbar />
      <div className="auth-page">
        <div className="auth-left dark-panel">
          <h1>Enter the support network.</h1>
          <ul className="benefits">
            <li>✓ Connect with expert mentors</li>
            <li>✓ Share your knowledge</li>
            <li>✓ Track your active impact</li>
          </ul>
        </div>
        <div className="auth-right">
          <div className="auth-form-container">
            <h2>Create Account</h2>
            <form onSubmit={handleSubmit} className="auth-form">
              <div className="form-group">
                <label className="label">Name</label>
                <input 
                  type="text" 
                  className="input-field" 
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  required 
                />
              </div>
              <div className="form-group">
                <label className="label">Email</label>
                <input 
                  type="email" 
                  className="input-field" 
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  required 
                />
              </div>
              <div className="form-group">
                <label className="label">Password</label>
                <input 
                  type="password" 
                  className="input-field" 
                  value={formData.password}
                  onChange={(e) => setFormData({...formData, password: e.target.value})}
                  required 
                />
              </div>
              <div className="form-group">
                <label className="label">Role Focus</label>
                <select 
                  className="input-field"
                  value={formData.role}
                  onChange={(e) => setFormData({...formData, role: e.target.value})}
                >
                  <option value="Need Help">I mainly need help</option>
                  <option value="Can Help">I mainly can help</option>
                  <option value="Both">I can do both</option>
                </select>
              </div>
              <button type="submit" className="btn-primary w-full">Create account</button>
            </form>
            <p className="auth-switch">
              Already have an account? <Link to="/login">Log In</Link>
            </p>
          </div>
        </div>
      </div>
      <style>{`
        .benefits {
          list-style: none;
          margin-top: 2rem;
          font-size: 1.125rem;
          color: #A0AAB2;
        }
        .benefits li {
          margin-bottom: 0.5rem;
        }
      `}</style>
    </>
  );
};

export default Register;
