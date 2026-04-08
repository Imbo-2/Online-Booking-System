import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function LoginPage() {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleMockAuth = (e) => {
    e.preventDefault();
    navigate('/login'); // Fixed: actually takes you to booking now
  };

  return (
    <div className="form-card centered-content">
      <h2>{isLogin ? 'Welcome' : 'Create an Account'}</h2>
      <p style={{ color: '#000000', fontSize: '0.9rem' }}>Please enter your credentials</p>
      
      <form onSubmit={handleMockAuth} className="form-card" style={{ margin: 0, padding: 0 }}>
        <input 
          type="email" placeholder="Email Address" required 
          value={email} onChange={(e) => setEmail(e.target.value)} 
          className="input-field" 
        />
        <input 
          type="password" placeholder="Password" required 
          value={password} onChange={(e) => setPassword(e.target.value)} 
          className="input-field" 
        />
        <button type="submit" className="btn-primary">
          {isLogin ? 'Log In' : 'Sign Up'}
        </button>
      </form>

      <p>
        {isLogin ? "Don't have an account? " : "Already have an account? "}
        <button type="button" onClick={() => setIsLogin(!isLogin)} className="btn-link">
          {isLogin ? 'Sign Up' : 'Log In'}
        </button>
      </p>
    </div>
  );
}