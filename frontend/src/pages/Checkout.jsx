import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { CheckCircle2, ShieldCheck, MapPin, CreditCard } from 'lucide-react';
import { useStore } from '../store/useStore';
import { useAuthStore } from '../store/useAuthStore';
// import api from '../services/api';

const Checkout = () => {
  const [step, setStep] = useState(1);
  const [address, setAddress] = useState({ street: '', city: '', state: '', pincode: '' });
  const [isProcessing, setIsProcessing] = useState(false);
  
  const { cart, cartCount, clearCart } = useStore();
  const { user } = useAuthStore();
  const navigate = useNavigate();

  const total = cart.reduce((acc, item) => acc + item.product.price * item.qty, 0);
  const tax = total * 0.05;
  const grandTotal = total + tax;

  useEffect(() => {
    if (cart.length === 0 && step !== 3) {
      navigate('/products');
    }
    // Pre-fill address if user has one
    if (user?.addresses?.length > 0 && !address.street) {
      setAddress(user.addresses[0]);
    }
  }, [cart, navigate, step, user, address.street]);

  const handleNextStep = (e) => {
    e.preventDefault();
    setStep(2);
  };

  const handleMockRazorpay = async () => {
    setIsProcessing(true);
    // Simulate Razorpay network transit
    await new Promise(r => setTimeout(r, 2000));
    
    // Fake Success Validation
    setIsProcessing(false);
    setStep(3);
    clearCart();
    // Theoretically here we would POST to /api/orders
  };

  return (
    <div className="container mx-auto px-4 py-8 min-h-[70vh]">
      <Helmet><title>Secure Checkout | Stitch Store</title></Helmet>

      {/* Checkout Stepper */}
      <div className="max-w-3xl mx-auto mb-12">
        <div className="flex justify-between items-center relative">
          <div className="absolute left-0 top-1/2 w-full h-1 bg-gray-200 -z-10 -translate-y-1/2"></div>
          <div className={`absolute left-0 top-1/2 h-1 bg-teal transition-all duration-500 -z-10 -translate-y-1/2`} style={{ width: step === 1 ? '0%' : step === 2 ? '50%' : '100%' }}></div>
          
          {[
            { num: 1, label: 'Shipping', icon: MapPin },
            { num: 2, label: 'Payment', icon: CreditCard },
            { num: 3, label: 'Confirmation', icon: CheckCircle2 }
          ].map((s) => (
            <div key={s.num} className="flex flex-col items-center">
              <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold border-4 transition-colors ${step >= s.num ? 'bg-teal border-white text-ocean' : 'bg-gray-200 border-white text-gray-500'}`}>
                <s.icon size={20} />
              </div>
              <span className={`mt-2 text-sm font-semibold ${step >= s.num ? 'text-ocean' : 'text-gray-400'}`}>{s.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Main Checkout Area */}
        <div className="md:col-span-2">
          <AnimatePresence mode="wait">
            
            {step === 1 && (
              <motion.div 
                key="step1"
                initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}
                className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100"
              >
                <h2 className="text-2xl font-heading font-bold text-ocean mb-6">Delivery details</h2>
                <form onSubmit={handleNextStep} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="md:col-span-2">
                       <label className="block text-sm font-medium text-gray-700 mb-1">Street Address</label>
                       <input required value={address.street || ''} onChange={e => setAddress({...address, street: e.target.value})} className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-teal focus:border-teal outline-none" placeholder="123 Aloha Street" />
                    </div>
                    <div>
                       <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
                       <input required value={address.city || ''} onChange={e => setAddress({...address, city: e.target.value})} className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-teal focus:border-teal outline-none" placeholder="Kauai" />
                    </div>
                    <div>
                       <label className="block text-sm font-medium text-gray-700 mb-1">State / Province</label>
                       <input required value={address.state || ''} onChange={e => setAddress({...address, state: e.target.value})} className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-teal focus:border-teal outline-none" placeholder="HI" />
                    </div>
                    <div>
                       <label className="block text-sm font-medium text-gray-700 mb-1">Pincode / ZIP</label>
                       <input required value={address.pincode || ''} onChange={e => setAddress({...address, pincode: e.target.value})} className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-teal focus:border-teal outline-none" placeholder="96714" />
                    </div>
                  </div>
                  <button type="submit" className="mt-6 w-full bg-ocean hover:bg-ocean/90 text-white font-bold py-4 rounded-xl transition-colors">
                    Continue to Payment
                  </button>
                </form>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div 
                key="step2"
                initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}
                className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100"
              >
                <div className="flex items-center space-x-2 text-ocean mb-6">
                  <ShieldCheck size={28} className="text-teal" />
                  <h2 className="text-2xl font-heading font-bold">Secure Payment Route</h2>
                </div>
                
                <div className="bg-blue-50 border border-blue-100 p-4 rounded-xl mb-6">
                  <p className="text-sm text-blue-800">
                    You will be redirected to the secure Razorpay portal to complete your purchase. We do not store any card details on our servers.
                  </p>
                </div>

                <div className="border rounded-xl p-4 flex items-center justify-between cursor-pointer border-teal bg-teal/5">
                  <div className="flex items-center space-x-4">
                    <div className="w-6 h-6 rounded-full border-4 border-teal flex items-center justify-center">
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-800">Pay via Razorpay</h4>
                      <p className="text-xs text-gray-500">Cards, UPI, NetBanking, Wallets</p>
                    </div>
                  </div>
                  {/* Fake Razorpay Logo */}
                  <div className="text-xl font-heading font-bold text-blue-800 tracking-tighter">Razorpay<span className="text-teal text-2xl leading-none">.</span></div>
                </div>

                <div className="flex space-x-4 mt-8">
                  <button onClick={() => setStep(1)} className="px-6 py-4 rounded-xl font-bold text-gray-600 hover:bg-gray-100 transition-colors">
                    Back
                  </button>
                  <button 
                    onClick={handleMockRazorpay}
                    disabled={isProcessing}
                    className="flex-grow bg-[#3399cc] hover:bg-[#2b88b7] text-white font-bold py-4 rounded-xl transition-colors shadow-lg flex items-center justify-center space-x-2"
                  >
                    {isProcessing ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        <span>Processing with Razorpay...</span>
                      </>
                    ) : (
                      <span>Pay ${grandTotal.toFixed(2)} Securely</span>
                    )}
                  </button>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div 
                key="step3"
                initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
                className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-center"
              >
                <div className="w-24 h-24 bg-teal/20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 size={48} className="text-teal" />
                </div>
                <h2 className="text-3xl font-heading font-bold text-ocean mb-2">Order Confirmed!</h2>
                <p className="text-gray-600 mb-8">Thank you for your purchase. Your Ohana gear is on its way. We've sent a confirmation email to {user?.email}.</p>
                <div className="bg-cream p-4 rounded-xl max-w-sm mx-auto mb-8 text-left">
                  <p className="text-sm font-semibold flex justify-between"><span>Order ID:</span> <span className="text-ocean">#{Math.floor(Math.random() * 1000000)}</span></p>
                  <p className="text-sm font-semibold flex justify-between mt-2"><span>Amount Paid:</span> <span className="text-ocean">${grandTotal.toFixed(2)}</span></p>
                </div>
                <button onClick={() => navigate('/products')} className="bg-coral hover:bg-coral/90 text-white font-bold py-3 px-8 rounded-full shadow-md transition-transform hover:-translate-y-1">
                  Continue Shopping
                </button>
              </motion.div>
            )}

          </AnimatePresence>
        </div>

        {/* Order Summary Sidebar */}
        <div className="md:col-span-1">
           {step !== 3 && (
            <div className="bg-gray-50 p-6 rounded-2xl sticky top-24 border border-gray-100">
              <h3 className="font-heading font-bold text-lg text-ocean mb-4">Order Summary</h3>
              <div className="space-y-4 mb-6 max-h-60 overflow-y-auto pr-2">
                {cart.map(item => (
                  <div key={`${item.product.id}-${item.size}`} className="flex space-x-3">
                    <img src={item.product.images[0]?.url} alt={item.product.name} className="w-16 h-16 object-cover rounded-md" />
                    <div className="flex flex-col justify-between text-sm flex-grow">
                      <p className="font-bold text-gray-800 line-clamp-1">{item.product.name}</p>
                      <p className="text-gray-500">Qty: {item.qty} | Size: {item.size}</p>
                      <p className="font-bold text-teal">${(item.product.price * item.qty).toFixed(2)}</p>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="border-t border-gray-200 pt-4 space-y-2 text-sm">
                <div className="flex justify-between text-gray-500"><span>Subtotal ({cartCount()} items)</span> <span>${total.toFixed(2)}</span></div>
                <div className="flex justify-between text-gray-500"><span>Estimated Tax (5%)</span> <span>${tax.toFixed(2)}</span></div>
                <div className="flex justify-between text-gray-500"><span>Shipping</span> <span className="text-teal font-semibold">Free</span></div>
                <div className="border-t border-gray-200 pt-3 mt-3 flex justify-between font-bold text-lg text-ocean">
                  <span>Total</span>
                  <span>${grandTotal.toFixed(2)}</span>
                </div>
              </div>
            </div>
           )}
        </div>
      </div>
    </div>
  );
};

export default Checkout;
