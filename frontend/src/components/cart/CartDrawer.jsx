import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, X, Trash2, ArrowRight } from 'lucide-react';
import { useStore } from '../../store/useStore';
import { Link } from 'react-router-dom';

const CartDrawer = ({ isOpen, setIsOpen }) => {
  const { cart, removeFromCart, addToCart, cartCount } = useStore();
  
  const total = cart.reduce((acc, item) => acc + item.product.price * item.qty, 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-[60] backdrop-blur-sm"
            onClick={() => setIsOpen(false)}
          />
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-white z-[70] shadow-2xl flex flex-col"
          >
            <div className="p-4 border-b flex justify-between items-center bg-cream">
              <div className="flex items-center space-x-2 text-ocean">
                <ShoppingBag size={24} />
                <h2 className="font-heading font-bold text-xl">Your Cart ({cartCount()})</h2>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="text-gray-500 hover:text-coral transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            <div className="flex-grow overflow-y-auto p-4 space-y-4">
              {cart.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-gray-500 space-y-4">
                  <ShoppingBag size={64} className="text-gray-300" />
                  <p>Your cart is empty.</p>
                  <button 
                    onClick={() => setIsOpen(false)}
                    className="text-teal font-bold hover:underline"
                  >
                    Continue Shopping
                  </button>
                </div>
              ) : (
                cart.map((item) => (
                  <div key={`${item.product.id}-${item.size}`} className="flex space-x-4 border-b pb-4">
                    <img 
                      src={item.product.images[0]?.url} 
                      alt={item.product.name} 
                      className="w-20 h-24 object-cover rounded-md bg-gray-100"
                    />
                    <div className="flex-grow flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-start">
                          <h3 className="font-bold text-ocean text-sm line-clamp-2 max-w-[80%]">
                            {item.product.name}
                          </h3>
                          <button 
                            onClick={() => removeFromCart(item.product.id, item.size)}
                            className="text-gray-400 hover:text-coral transition-colors"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                        <p className="text-xs text-gray-500 mt-1">Size: {item.size}</p>
                      </div>
                      
                      <div className="flex justify-between items-center mt-2">
                        <div className="flex items-center border rounded-md">
                          <button 
                            onClick={() => addToCart(item.product, -1, item.size)}
                            className="px-2 py-1 text-gray-500 hover:text-ocean disabled:opacity-50"
                            disabled={item.qty <= 1}
                          >
                            -
                          </button>
                          <span className="px-2 text-sm font-bold">{item.qty}</span>
                          <button 
                            onClick={() => addToCart(item.product, 1, item.size)}
                            className="px-2 py-1 text-gray-500 hover:text-ocean"
                          >
                            +
                          </button>
                        </div>
                        <span className="font-bold text-teal">${(item.product.price * item.qty).toFixed(2)}</span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="border-t p-4 bg-cream">
                <div className="flex justify-between mb-4 font-bold text-ocean text-lg">
                  <span>Subtotal</span>
                  <span>${total.toFixed(2)}</span>
                </div>
                <p className="text-xs text-gray-500 mb-4">Shipping and taxes calculated at checkout.</p>
                <Link 
                  to="/checkout"
                  onClick={() => setIsOpen(false)}
                  className="w-full bg-coral hover:bg-coral/90 text-white font-bold py-3 rounded-full flex justify-center items-center space-x-2 transition-all shadow-md hover:shadow-lg"
                >
                  <span>Checkout</span>
                  <ArrowRight size={18} />
                </Link>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CartDrawer;
