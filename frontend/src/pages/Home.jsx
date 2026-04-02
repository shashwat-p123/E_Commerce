import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Play } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import api from '../services/api';
import { Link } from 'react-router-dom';

const Home = () => {
  const [trending, setTrending] = useState([]);

  useEffect(() => {
    const fetchTrending = async () => {
      try {
        const { data } = await api.get('/products?limit=4');
        setTrending(data.products || []);
      } catch (error) {
        console.error('Error fetching trending', error);
      }
    };
    fetchTrending();
  }, []);

  return (
    <div className="bg-cream min-h-screen relative overflow-hidden flex flex-col font-body text-ocean">
      <Helmet>
        <title>Stitch Store – Discover Premium Tropical Wear</title>
      </Helmet>

      {/* Main Structural Container - Giving it rounded edges if on huge screen, or just raw bleeding */}
      <main className="flex-grow container mx-auto px-4 md:px-8 pt-16 lg:pt-24 pb-12 flex flex-col justify-between relative z-10 min-h-[80vh]">
        
        {/* Top Typography Section */}
        <div className="flex flex-col lg:flex-row justify-between items-end relative">
          
          <div className="max-w-4xl w-full z-20">
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="text-6xl md:text-[5.5rem] lg:text-[7rem] font-heading font-black leading-[0.9] tracking-tighter"
            >
              Discover <span className="inline-block w-8 md:w-16 h-2 md:h-3 bg-ocean align-middle -mt-4 md:-mt-8 mx-2 rounded-full"></span> Setting,<br/>
              <span className="relative">
                Ohana-Boosting
                <span className="absolute -z-10 bottom-2 bg-coral/20 w-full h-[30%] left-0"></span>
              </span><br/>
              apparel
            </motion.h1>

            {/* Inline Avatars and Rating */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="flex items-center mt-6 ml-1 md:ml-4"
            >
              {/* Fake Avatar Stack */}
              <div className="flex -space-x-3">
                <img className="w-10 h-10 md:w-12 md:h-12 rounded-full border-2 border-cream object-cover" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=100&auto=format&fit=crop" alt="User 1"/>
                <img className="w-10 h-10 md:w-12 md:h-12 rounded-full border-2 border-cream object-cover" src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=100&auto=format&fit=crop" alt="User 2"/>
                <img className="w-10 h-10 md:w-12 md:h-12 rounded-full border-2 border-cream object-cover" src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=100&auto=format&fit=crop" alt="User 3"/>
                <img className="w-10 h-10 md:w-12 md:h-12 rounded-full border-2 border-cream object-cover" src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=100&auto=format&fit=crop" alt="User 4"/>
              </div>
              <div className="flex items-center ml-4 space-x-1 font-bold text-sm md:text-base">
                <svg className="w-4 h-4 md:w-5 md:h-5 text-coral" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                <span>4.9/5.0</span>
              </div>
            </motion.div>
          </div>

          {/* Right Floating Play Circular Button */}
          <motion.div 
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.8, type: "spring", stiffness: 100 }}
            className="mt-12 lg:mt-0 relative flex items-center justify-center shrink-0 lg:-mt-24 lg:mr-12"
          >
            {/* Rotating SVG Text */}
            <motion.div 
              animate={{ rotate: 360 }} 
              transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 w-32 h-32 md:w-40 md:h-40 pointer-events-none"
            >
              <svg viewBox="0 0 100 100" width="100%" height="100%">
                <defs>
                  <path id="circlePath" d="M 50, 50 m -35, 0 a 35,35 0 1,1 70,0 a 35,35 0 1,1 -70,0" />
                </defs>
                <text className="text-[10px] uppercase font-bold tracking-[0.25em] fill-ocean">
                  <textPath href="#circlePath" startOffset="0%">
                    play video • play video •
                  </textPath>
                </text>
              </svg>
            </motion.div>
            
            {/* Center Orange Play Button */}
            <button className="w-16 h-16 md:w-20 md:h-20 bg-coral rounded-full flex items-center justify-center text-white hover:scale-105 transition-transform z-10 shadow-lg">
              <Play fill="currentColor" size={24} className="ml-1" />
            </button>
          </motion.div>

        </div>

        {/* Bottom Product Arche Cards */}
        <div className="mt-20 lg:mt-32 w-full max-w-[1400px] mx-auto z-20">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 lg:gap-8 px-2 md:px-0">
            {trending.length > 0 ? trending.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 100 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 + (index * 0.1), duration: 0.8, type: "spring" }}
                className="relative group cursor-pointer"
              >
                {/* Arched Container */}
                <div className="relative w-full aspect-[3/4] md:aspect-[4/5] rounded-[2rem] md:rounded-t-[4rem] md:rounded-b-[2rem] overflow-hidden bg-coral/10">
                  <img 
                    src={item.images[0]?.url} 
                    alt={item.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  {/* Floating Heart Button */}
                  <button className="absolute top-4 right-4 md:top-6 md:right-6 w-10 h-10 md:w-12 md:h-12 border border-white/40 rounded-full flex items-center justify-center text-white backdrop-blur-sm bg-white/10 hover:bg-white hover:text-coral transition-colors z-30">
                    <Heart size={20} />
                  </button>
                </div>
              </motion.div>
            )) : (
              // Skeleton Arch Layout if empty
              [1,2,3,4].map((n) => (
                 <div key={n} className="w-full aspect-[4/5] rounded-t-[4rem] rounded-b-[2rem] bg-black/5 animate-pulse"></div>
              ))
            )}
          </div>
        </div>

      </main>

      {/* Decorative Background Lines corresponding to the orange swooshes in image */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none z-0 text-coral/40" style={{ strokeWidth: '1.5' }}>
        <path d="M-100 200 Q 400 500, 1500 -100" fill="none" stroke="currentColor" strokeWidth="8" className="opacity-20 hidden lg:block" />
        <path d="M-100 800 Q 800 1000, 1500 500" fill="none" stroke="currentColor" strokeWidth="6" className="opacity-10" />
      </svg>
    </div>
  );
};

export default Home;
