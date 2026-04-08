import { useState } from 'react';
import { supabase } from '../supabaseClient';

export default function Auth({ onLoginSuccess }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleAuth = async (type) => {
    setLoading(true);
    setMessage('');
    
    let error;
    if (type === 'login') {
      const { error: signInError } = await supabase.auth.signInWithPassword({ email, password });
      error = signInError;
    } else {
      const { error: signUpError } = await supabase.auth.signUp({ email, password });
      error = signUpError;
      if (!error) setMessage('Signup successful! You can now log in.');
    }

    if (error) {
      setMessage(error.message);
    } else if (type === 'login') {
      onLoginSuccess(); // Move to the next step
    }
    setLoading(false);
  };

  return (
    <div style={{ border: '1px solid #ccc', padding: '20px', borderRadius: '8px', marginBottom: '20px' }}>
      <h3>Log In or Sign Up</h3>
      <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} style={{ display: 'block', width: '100%', marginBottom: '10px', padding: '8px' }} />
      <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} style={{ display: 'block', width: '100%', marginBottom: '10px', padding: '8px' }} />
      
      <div style={{ display: 'flex', gap: '10px' }}>
        <button onClick={() => handleAuth('login')} disabled={loading} style={{ padding: '10px', flex: 1, backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '5px' }}>
          {loading ? 'Processing...' : 'Log In'}
        </button>
        <button onClick={() => handleAuth('signup')} disabled={loading} style={{ padding: '10px', flex: 1, backgroundColor: '#17a2b8', color: 'white', border: 'none', borderRadius: '5px' }}>
          Sign Up
        </button>
      </div>
      {message && <p style={{ color: message.includes('successful') ? 'green' : 'red', marginTop: '10px' }}>{message}</p>}
    </div>
  );
}