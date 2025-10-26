import React, { useState } from 'react';
import axios from 'axios';

function LoginForm() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [protectedMessage, setProtectedMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!username || !password) {
      setError('Both username and password are required');
      return;
    }

    try {
      // Login request
      const response = await axios.post('http://localhost:5000/login', { username, password });
      const token = response.data.token;
      setError('');

      // Access protected route
      const protectedRes = await axios.get('http://localhost:5000/protected', {
        headers: { Authorization: `Bearer ${token}` },
      });

      setProtectedMessage(protectedRes.data.message);
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
      setProtectedMessage('');
    }
  };

  return (
    <div style={{ maxWidth: '400px', margin: 'auto' }}>
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '10px' }}>
          <label>Username:</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            style={{ width: '100%', padding: '5px' }}
          />
        </div>
        <div style={{ marginBottom: '10px' }}>
          <label>Password:</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{ width: '100%', padding: '5px' }}
          />
        </div>
        {error && <p style={{ color: 'red' }}>{error}</p>}
        <button type="submit" style={{ width: '100%', padding: '5px' }}>Login</button>
      </form>
      {protectedMessage && <p style={{ color: 'green', marginTop: '10px' }}>{protectedMessage}</p>}
    </div>
  );
}

export default LoginForm;
