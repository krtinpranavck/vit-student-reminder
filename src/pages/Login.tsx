import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion } from 'motion/react';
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      if (isRegister) {
        await register(email, password, name, isHosteller);
      } else {
        await login(email, password);
      }
      navigate('/dashboard');
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] flex items-center justify-center p-6">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,_rgba(255,215,0,0.05),transparent_50%)]" />
      
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="w-full max-w-md glass p-12 rounded-3xl border-white/10 relative z-10"
      >
        <div className="flex items-center gap-3 mb-12 justify-center">
          <div className="w-12 h-12 bg-vit-gold rounded-xl flex items-center justify-center">
            <Zap className="text-black" size={28} fill="currentColor" />
          </div>
          <span className="text-2xl font-display font-bold tracking-tighter">VIT REMINDER</span>
        </div>

        <h2 className="text-3xl font-display font-bold mb-8 text-center">
          {isRegister ? 'Create Account' : 'Welcome Back'}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          {isRegister && (
            <div className="space-y-2">
              <label className="text-xs font-mono uppercase tracking-widest text-white/40">Full Name</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" size={18} />
                <input 
                  type="text" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-4 pl-12 pr-4 focus:ring-2 focus:ring-vit-gold/50 outline-none transition-all"
                  placeholder="John Doe"
                  required
                />
              </div>
            </div>
          )}

          <div className="space-y-2">
            <label className="text-xs font-mono uppercase tracking-widest text-white/40">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" size={18} />
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl py-4 pl-12 pr-4 focus:ring-2 focus:ring-vit-gold/50 outline-none transition-all"
                placeholder="student@vit.ac.in"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-mono uppercase tracking-widest text-white/40">Password</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" size={18} />
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl py-4 pl-12 pr-4 focus:ring-2 focus:ring-vit-gold/50 outline-none transition-all"
                placeholder="••••••••"
                required
              />
            </div>
          </div>

          {isRegister && (
            <div className="flex items-center gap-3 py-2">
              <input 
                type="checkbox" 
                checked={isHosteller}
                onChange={(e) => setIsHosteller(e.target.checked)}
                className="w-5 h-5 rounded border-white/10 bg-white/5 text-vit-gold focus:ring-vit-gold"
              />
              <span className="text-sm text-white/60">I am a hosteller</span>
            </div>
          )}

          {error && <p className="text-red-400 text-sm text-center">{error}</p>}

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            className="w-full py-4 bg-white text-black rounded-xl font-bold hover:bg-vit-gold transition-colors"
          >
            {isRegister ? 'Register' : 'Login'}
          </motion.button>
        </form>

        <p className="mt-8 text-center text-white/40 text-sm">
          {isRegister ? 'Already have an account?' : "Don't have an account?"}
          <button 
            onClick={() => setIsRegister(!isRegister)}
            className="ml-2 text-vit-gold hover:underline font-semibold"
          >
            {isRegister ? 'Login' : 'Register'}
          </button>
        </p>
      </motion.div>
    </div>
  );
};

export default Login;
