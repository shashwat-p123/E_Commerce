import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, Globe, ChevronDown } from 'lucide-react';
import { useStore } from '../../store/useStore';
import { useAuthStore } from '../../store/useAuthStore';
import CartDrawer from '../cart/CartDrawer';

const Navbar = () => {
  const { cartCount, isCartOpen, toggleCartDrawer } = useStore();
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <>
      <header className="pt-6 px-4 md:px-8 w-full z-50">
        <div className="container mx-auto flex items-center justify-between">
          
          {/* Logo / Home Button - The Orange Pill */}
          <Link to="/" className="w-12 h-12 md:w-14 md:h-14 bg-coral rounded-full flex flex-col items-center justify-center text-white font-bold cursor-pointer hover:scale-105 transition-transform shrink-0">
            {/* Minimal Double Triangle Icon matching screenshot */}
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 21L21 12H16.5L12 16.5L7.5 12H3L12 21Z" fill="currentColor"/>
              <path d="M12 12M21 3L12 12V3L3 12L12 21L21 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M12 11.5L20 3.5H15.5L12 7L8.5 3.5H4L12 11.5Z" fill="currentColor"/>
            </svg>
          </Link>

          {/* Desktop Central Navigation - The Joined Pills */}
          <nav className="hidden lg:flex flex-grow justify-center mx-4 max-w-4xl">
            <div className="flex border border-ocean rounded-full bg-cream overflow-hidden shadow-sm">
              <Link to="/products?category=New" className="flex items-center px-8 md:px-12 py-3 text-ocean text-xs font-bold tracking-widest hover:bg-black/5 transition-colors border-r border-ocean">
                NEW IN <span className="ml-2"><ChevronDown size={14}/></span>
              </Link>
              <Link to="/products" className="flex items-center px-8 md:px-12 py-3 text-ocean text-xs font-bold tracking-widest hover:bg-black/5 transition-colors border-r border-ocean">
                CATALOG <span className="ml-2"><ChevronDown size={14}/></span>
              </Link>
              <Link to="/products?category=Promo" className="flex items-center px-8 md:px-12 py-3 text-ocean text-xs font-bold tracking-widest hover:bg-black/5 transition-colors">
                PROMO <span className="ml-2"><ChevronDown size={14}/></span>
              </Link>
            </div>
          </nav>

          {/* Spacer for mobile layout */}
          <div className="flex-grow lg:hidden"></div>

          {/* Right Actions */}
          <div className="flex items-center space-x-2 md:space-x-3 shrink-0">
            {/* Language Pill */}
            <div className="hidden sm:flex items-center border border-ocean rounded-full px-6 py-3 bg-cream hover:bg-black/5 cursor-pointer text-xs font-bold tracking-widest transition-colors">
              <Globe size={16} className="mr-2 text-ocean" />
              EN <ChevronDown size={14} className="ml-2" />
            </div>

            {/* Cart Pill (Dark) */}
            <button 
              onClick={() => toggleCartDrawer(true)} 
              className="flex items-center border border-ocean rounded-full px-6 md:px-8 py-3 bg-ocean text-white hover:bg-black cursor-pointer text-xs font-bold tracking-widest transition-colors shadow-lg"
            >
              MY CART <ShoppingCart size={16} className="ml-3" />
              {cartCount() > 0 && <span className="ml-2 font-black text-coral">({cartCount()})</span>}
            </button>
          </div>

        </div>
      </header>
      
      <CartDrawer isOpen={isCartOpen} setIsOpen={toggleCartDrawer} />
    </>
  );
};

export default Navbar;
