import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Zap, Mail, Lock, User, Home as HomeIcon } from '../components/Icons';

const Login = () => {
  const [isRegister, setIsRegister] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [isHosteller, setIsHosteller] = useState(false);
  const [error, setError] = useState('');
  const { login, register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      if (isRegister) {
        await register(email, password, name, isHosteller);
      } else {
        await login(email, password);
      }
      navigate('/dashboard');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="login-wrapper">
      <div className="login-bg-glow" />
      
      <div className="login-card glass appear-anim">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '3rem', justifyContent: 'center' }}>
          <div style={{ width: '3rem', height: '3rem', backgroundColor: 'var(--color-vit-gold)', borderRadius: '0.75rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Zap color="#050505" size={28} fill="currentColor" />
          </div>
          <span style={{ fontSize: '1.5rem', fontFamily: 'var(--font-display)', fontWeight: 'bold', letterSpacing: '-0.05em' }}>VIT REMINDER</span>
        </div>

        <h2 style={{ fontSize: '1.875rem', fontFamily: 'var(--font-display)', fontWeight: 'bold', marginBottom: '2rem', textAlign: 'center', color: '#fff' }}>
          {isRegister ? 'Create Account' : 'Welcome Back'}
        </h2>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          {isRegister && (
            <div className="input-group">
              <label>Full Name</label>
              <div style={{ position: 'relative' }}>
                <div className="input-icon-wrapper"><User size={18} /></div>
                <input 
                  type="text" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="login-input"
                  placeholder="John Doe"
                  required
                />
              </div>
            </div>
          )}

          <div className="input-group">
            <label>Email Address</label>
            <div style={{ position: 'relative' }}>
              <div className="input-icon-wrapper"><Mail size={18} /></div>
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="login-input"
                placeholder="student@vit.ac.in"
                required
              />
            </div>
          </div>

          <div className="input-group">
            <label>Password</label>
            <div style={{ position: 'relative' }}>
              <div className="input-icon-wrapper"><Lock size={18} /></div>
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="login-input"
                placeholder="••••••••"
                required
              />
            </div>
          </div>

          {isRegister && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.5rem 0' }}>
              <input 
                type="checkbox" 
                checked={isHosteller}
                onChange={(e) => setIsHosteller(e.target.checked)}
                style={{ width: '1.25rem', height: '1.25rem', accentColor: 'var(--color-vit-gold)' }}
              />
              <span style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.6)' }}>I am a hosteller</span>
            </div>
          )}

          {error && <p style={{ color: 'var(--error-color)', fontSize: '0.875rem', textAlign: 'center' }}>{error}</p>}

          <button type="submit" className="submit-btn primary-btn" style={{ width: '100%', padding: '1rem', marginTop: '0.5rem' }}>
            {isRegister ? 'Register' : 'Login'}
          </button>
        </form>

        <p style={{ marginTop: '2rem', textAlign: 'center', color: 'rgba(255,255,255,0.4)', fontSize: '0.875rem' }}>
          {isRegister ? 'Already have an account?' : "Don't have an account?"}
          <button 
            type="button"
            onClick={() => {
                setIsRegister(!isRegister);
                setError('');
            }}
            style={{ marginLeft: '0.5rem', color: 'var(--color-vit-gold)', fontWeight: '600', textDecoration: 'none', background: 'none', border: 'none', cursor: 'pointer' }}
            className="hover-underline"
          >
            {isRegister ? 'Login' : 'Register'}
          </button>
        </p>
      </div>
      
      <style>{`
        .login-wrapper {
            min-height: 100vh;
            background-color: #050505;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 1.5rem;
            position: relative;
        }
        .login-bg-glow {
            position: absolute;
            inset: 0;
            background: radial-gradient(circle at 50% 50%, rgba(255,215,0,0.05), transparent 50%);
        }
        .login-card {
            width: 100%;
            max-width: 28rem;
            padding: 3rem;
            border-radius: 1.5rem;
            border: 1px solid rgba(255,255,255,0.1);
            position: relative;
            z-index: 10;
        }

        .appear-anim {
            animation: appear 0.4s ease-out;
        }
        @keyframes appear {
            from { transform: scale(0.95); opacity: 0; }
            to { transform: scale(1); opacity: 1; }
        }

        .input-group label {
            display: block;
            font-size: 0.75rem;
            font-family: var(--font-mono);
            text-transform: uppercase;
            letter-spacing: 0.1em;
            color: rgba(255,255,255,0.4);
            margin-bottom: 0.5rem;
        }
        .input-icon-wrapper {
            position: absolute;
            left: 1rem;
            top: 50%;
            transform: translateY(-50%);
            color: rgba(255,255,255,0.2);
            pointer-events: none;
        }
        .login-input {
            width: 100%;
            background-color: rgba(255,255,255,0.05);
            border: 1px solid rgba(255,255,255,0.1);
            border-radius: 0.75rem;
            padding: 1rem 1rem 1rem 3rem;
            color: white;
            outline: none;
            transition: all var(--transition-normal);
        }
        .login-input:focus {
            border-color: rgba(255,215,0,0.5);
            box-shadow: 0 0 0 2px rgba(255,215,0,0.2);
        }

        .submit-btn {
            background-color: white;
            color: black;
            border-radius: 0.75rem;
            font-weight: bold;
            font-size: 1rem;
            transition: all var(--transition-fast);
            border: none;
            cursor: pointer;
        }
        .submit-btn:hover { background-color: var(--color-vit-gold); transform: scale(1.02); }
        .submit-btn:active { transform: scale(0.98); }

        .hover-underline:hover { text-decoration: underline; }
      `}</style>
    </div>
  );
};

export default Login;
