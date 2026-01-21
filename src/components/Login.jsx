import { useState } from 'react';

export default function Login({ onLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    if (username && password) {
      onLogin(username);
    } else {
      setError('Invalid credentials specified.');
    }
  };

  return (
    <div style={{
      display: 'flex', 
      justifyContent: 'center', 
      alignItems: 'center', 
      height: '100vh', 
      backgroundColor: '#3a6ea5' // Windows desktop blue
    }}>
      <div className="window" style={{ width: '400px' }}>
        <div className="title-bar">
          <div className="title-bar-text">Globex ERP System Login</div>
          <div className="title-bar-controls">
            <button aria-label="Close" style={{background:'transparent', border:0, color:'white', fontWeight:'bold'}}>X</button>
          </div>
        </div>
        <div className="window-body" style={{ padding: '20px' }}>
          <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', marginBottom: '15px' }}>
            <img src="https://win98icons.alexmeub.com/icons/png/computer_explorer-4.png" alt="icon" style={{ width: '32px', marginRight: '15px' }} />
            <div>
              <h2 style={{ fontSize: '14px', marginBottom: '5px' }}>Welcome to Globex ERP</h2>
              <p style={{ margin: 0 }}>Please enter your user credentials.</p>
            </div>
          </div>
          
          <form onSubmit={handleLogin}>
            <div style={{ marginBottom: '10px' }}>
              <label style={{ display: 'block', marginBottom: '3px' }}>User ID:</label>
              <input 
                type="text" 
                style={{ width: '100%' }} 
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
            </div>
            <div style={{ marginBottom: '15px' }}>
              <label style={{ display: 'block', marginBottom: '3px' }}>Password:</label>
              <input 
                type="password" 
                style={{ width: '100%' }} 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            
            {error && (
              <div style={{ color: 'red', marginBottom: '10px', textAlign: 'center' }}>
                {error}
              </div>
            )}

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '5px' }}>
              <button type="submit" className="legacy-btn" style={{ minWidth: '80px' }}>OK</button>
              <button type="button" className="legacy-btn" style={{ minWidth: '80px' }}>Cancel</button>
            </div>
          </form>
        </div>
        <div className="status-bar">
          <span>v4.2.1 (Build 2003)</span>
          <span style={{ marginLeft: 'auto' }}>System: ONLINE</span>
        </div>
      </div>
    </div>
  );
}
