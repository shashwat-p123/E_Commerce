import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuthStore } from '../store/useAuthStore';
import { LogIn, Waves } from 'lucide-react';
import { Helmet } from 'react-helmet-async';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login, user, loading, error, clearError } = useAuthStore();
  
  const navigate = useNavigate();
  const location = useLocation();
  const redirect = new URLSearchParams(location.search).get('redirect') || '/';

  useEffect(() => {
    if (user) navigate(redirect);
    return () => clearError();
  }, [user, navigate, redirect, clearError]);

  const submitHandler = async (e) => {
    e.preventDefault();
    await login(email, password);
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center bg-[url('https://images.unsplash.com/photo-1549488344-1f9b8d2bd1f3?q=80&w=2000')] bg-cover bg-center relative">
      <Helmet><title>Sign In | Stitch Store</title></Helmet>
      
      {/* Overlay to darken background image */}
      <div className="absolute inset-0 bg-ocean/70 backdrop-blur-sm z-0"></div>

      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="z-10 w-full max-w-md"
      >
        <div className="bg-white/10 backdrop-blur-md border border-white/20 p-8 rounded-3xl shadow-2xl overflow-hidden relative">
          {/* Decorative Background Waves */}
          <div className="absolute -top-10 -right-10 text-white/5 rotate-12 pointer-events-none">
            <Waves size={200} />
          </div>

          <div className="text-center mb-8 relative z-10">
            <h1 className="text-4xl font-heading font-extrabold text-cream drop-shadow-md">Welcome Back</h1>
            <p className="text-teal font-medium mt-2">Join your Ohana.</p>
          </div>

          {error && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-coral/20 border border-coral text-cream p-3 rounded-xl mb-6 text-sm text-center">
              {error}
            </motion.div>
          )}

          <form onSubmit={submitHandler} className="space-y-5 relative z-10">
            <div>
              <label className="block text-cream text-sm font-semibold mb-2">Email Address</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-white/20 border border-white/30 rounded-xl px-4 py-3 text-cream placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-teal transition-all"
                placeholder="stitch@example.com"
              />
            </div>

            <div>
              <label className="block text-cream text-sm font-semibold mb-2">Password</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-white/20 border border-white/30 rounded-xl px-4 py-3 text-cream placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-teal transition-all"
                placeholder="••••••••"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-teal hover:bg-teal/90 text-ocean font-bold py-3 px-4 rounded-xl shadow-lg transition-transform hover:-translate-y-1 mt-4 flex justify-center items-center gap-2"
            >
              {loading ? <div className="w-5 h-5 border-2 border-ocean border-t-transparent rounded-full animate-spin"></div> : <><LogIn size={20} /> Sign In</>}
            </button>
          </form>

          <div className="mt-8 text-center text-cream/80 text-sm relative z-10">
            New to our island?{' '}
            <Link to={redirect ? `/signup?redirect=${redirect}` : '/signup'} className="text-teal font-bold hover:underline">
              Create an Account
            </Link>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;
