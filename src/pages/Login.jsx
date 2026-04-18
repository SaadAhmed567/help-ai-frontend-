import { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import Navbar from '../components/Navbar';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await login(email, password);
      navigate('/dashboard');
    } catch (error) {
      console.error('Login Error:', error);
      const msg = error.response?.data?.message || error.message || 'Login failed.';
      alert('Login Error: ' + msg);
    }
  };

  return (
    <>
      <Navbar />
      <div className="auth-page">
        <div className="auth-left dark-panel">
          <h1>Welcome Back</h1>
          <p>Resume your impact on the community.</p>
        </div>
        <div className="auth-right">
          <div className="auth-form-container">
            <h2>Log In</h2>
            <form onSubmit={handleSubmit} className="auth-form">
              <div className="form-group">
                <label className="label">Email</label>
                <input 
                  type="email" 
                  className="input-field" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required 
                />
              </div>
              <div className="form-group">
                <label className="label">Password</label>
                <input 
                  type="password" 
                  className="input-field" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required 
                />
              </div>
              <button type="submit" className="btn-primary w-full">Continue to dashboard</button>
            </form>
            <p className="auth-switch">
              Don't have an account? <Link to="/register">Register</Link>
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Login;
