import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuthStore } from '../store/useAuthStore';
import { UserPlus, Waves } from 'lucide-react';
import { Helmet } from 'react-helmet-async';

const Signup = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [message, setMessage] = useState(null);
  
  const { signup, user, loading, error, clearError } = useAuthStore();
  
  const navigate = useNavigate();
  const location = useLocation();
  const redirect = new URLSearchParams(location.search).get('redirect') || '/';

  useEffect(() => {
    if (user) navigate(redirect);
    return () => clearError();
  }, [user, navigate, redirect, clearError]);

  const submitHandler = async (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setMessage('Passwords do not match');
    } else {
      setMessage(null);
      await signup(name, email, password, ''); // Simple implementation without phone
    }
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center bg-[url('https://images.unsplash.com/photo-1549488344-1f9b8d2bd1f3?q=80&w=2000')] bg-cover bg-center relative py-12">
      <Helmet><title>Sign Up | Stitch Store</title></Helmet>
      
      {/* Overlay to darken background image */}
      <div className="absolute inset-0 bg-ocean/70 backdrop-blur-sm z-0"></div>

      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="z-10 w-full max-w-md"
      >
        <div className="bg-white/10 backdrop-blur-md border border-white/20 p-8 rounded-3xl shadow-2xl overflow-hidden relative">
          <div className="absolute -bottom-10 -left-10 text-white/5 rotate-12 pointer-events-none">
            <Waves size={200} />
          </div>

          <div className="text-center mb-8 relative z-10">
            <h1 className="text-4xl font-heading font-extrabold text-cream drop-shadow-md">Join Ohana</h1>
            <p className="text-teal font-medium mt-2">Create your island account.</p>
          </div>

          {(error || message) && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-coral/20 border border-coral text-cream p-3 rounded-xl mb-6 text-sm text-center">
              {message || error}
            </motion.div>
          )}

          <form onSubmit={submitHandler} className="space-y-4 relative z-10">
            <div>
              <label className="block text-cream text-sm font-semibold mb-1">Full Name</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-white/20 border border-white/30 rounded-xl px-4 py-2.5 text-cream placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-teal transition-all"
                placeholder="Lilo Pelekai"
              />
            </div>

            <div>
              <label className="block text-cream text-sm font-semibold mb-1">Email Address</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-white/20 border border-white/30 rounded-xl px-4 py-2.5 text-cream placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-teal transition-all"
                placeholder="stitch@example.com"
              />
            </div>

            <div>
              <label className="block text-cream text-sm font-semibold mb-1">Password</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-white/20 border border-white/30 rounded-xl px-4 py-2.5 text-cream placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-teal transition-all"
                placeholder="••••••••"
              />
            </div>

            <div>
              <label className="block text-cream text-sm font-semibold mb-1">Confirm Password</label>
              <input
                type="password"
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full bg-white/20 border border-white/30 rounded-xl px-4 py-2.5 text-cream placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-teal transition-all"
                placeholder="••••••••"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-teal hover:bg-teal/90 text-ocean font-bold py-3 px-4 rounded-xl shadow-lg transition-transform hover:-translate-y-1 mt-4 flex justify-center items-center gap-2"
            >
              {loading ? <div className="w-5 h-5 border-2 border-ocean border-t-transparent rounded-full animate-spin"></div> : <><UserPlus size={20} /> Sign Up</>}
            </button>
          </form>

          <div className="mt-6 text-center text-cream/80 text-sm relative z-10">
            Already have an account?{' '}
            <Link to={redirect ? `/login?redirect=${redirect}` : '/login'} className="text-teal font-bold hover:underline">
              Sign In
            </Link>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Signup;
