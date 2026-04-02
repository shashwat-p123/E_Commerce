import { Link } from 'react-router-dom';
import { Globe, Mail, Phone, MessageCircle } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-ocean text-cream pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div className="space-y-4">
            <h3 className="text-2xl font-heading font-bold text-teal">STITCH STORE</h3>
            <p className="text-white/80 max-w-xs text-sm">
              Your one-stop tropical destination for the most playful and premium Disney merchandise. Ohana means family, and family means nobody gets left behind!
            </p>
            <div className="flex space-x-4 pt-2">
              <a href="#" className="hover:text-teal transition-colors"><Globe size={20} /></a>
              <a href="#" className="hover:text-teal transition-colors"><MessageCircle size={20} /></a>
              <a href="#" className="hover:text-teal transition-colors"><Mail size={20} /></a>
              <a href="#" className="hover:text-teal transition-colors"><Phone size={20} /></a>
            </div>
          </div>
          
          <div>
            <h4 className="font-bold text-lg mb-4 text-lavender">Shop</h4>
            <ul className="space-y-2 text-sm text-white/80">
              <li><Link to="/products?category=Men" className="hover:text-teal transition-colors">Men's Apparel</Link></li>
              <li><Link to="/products?category=Women" className="hover:text-teal transition-colors">Women's Apparel</Link></li>
              <li><Link to="/products?category=Kids" className="hover:text-teal transition-colors">Kids & Babies</Link></li>
              <li><Link to="/products?category=Accessories" className="hover:text-teal transition-colors">Accessories</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-4 text-lavender">Customer Care</h4>
            <ul className="space-y-2 text-sm text-white/80">
              <li><Link to="/contact" className="hover:text-teal transition-colors">Contact Us</Link></li>
              <li><Link to="/faq" className="hover:text-teal transition-colors">FAQs</Link></li>
              <li><Link to="/returns" className="hover:text-teal transition-colors">Returns & Exchanges</Link></li>
              <li><Link to="/shipping" className="hover:text-teal transition-colors">Shipping Information</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-4 text-lavender">Newsletter</h4>
            <p className="text-sm text-white/80 mb-4">Subscribe to receive updates, access to exclusive deals, and more.</p>
            <form className="flex" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="bg-white/10 border border-white/20 px-4 py-2 rounded-l-md w-full focus:outline-none focus:border-teal text-cream placeholder-white/50"
              />
              <button type="submit" className="bg-teal hover:bg-teal/90 text-ocean font-bold px-4 py-2 rounded-r-md transition-colors">
                Subscribe
              </button>
            </form>
          </div>
        </div>
        
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-white/50">
          <p>&copy; {new Date().getFullYear()} Stitch Store. All Rights Reserved.</p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
