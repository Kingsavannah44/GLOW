import { useState, FormEvent } from 'react';
import { CartItem } from '../types';
import { X, Check, CreditCard, ShieldCheck, Mail, MapPin, Truck, ArrowRight, ArrowLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onClearCart: () => void;
}

export default function CheckoutModal({
  isOpen,
  onClose,
  cart,
  onClearCart
}: CheckoutModalProps) {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  
  // Shipping states
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [zip, setZip] = useState('');

  // Card states
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');

  // Generated info
  const [orderId] = useState(() => `GLOW-${Math.floor(Math.random() * 900000) + 100000}`);

  const subtotal = cart.reduce((acc, item) => {
    const itemPrice = item.product?.price || item.bundle?.price || 0;
    return acc + itemPrice * item.quantity;
  }, 0);

  const shipping = subtotal > 75 ? 0 : 5.99;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  const handleNextStep = (e: FormEvent) => {
    e.preventDefault();
    if (step === 1) {
      setStep(2);
    } else if (step === 2) {
      setStep(3);
    }
  };

  const handlePlaceOrder = () => {
    setStep(4);
    onClearCart();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-950/40 backdrop-blur-xs">
      <motion.div
        initial={{ opacity: 0, scale: 0.98, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.98, y: 15 }}
        className="bg-white rounded-none w-full max-w-2xl max-h-[90vh] overflow-hidden border border-brand-200 shadow-2xl flex flex-col relative"
      >
        {/* Header */}
        <div className="p-6 border-b border-brand-200 bg-brand-50 flex justify-between items-center">
          <div>
            <h2 className="font-serif italic font-light text-2xl text-brand-950">Secure Checkout //</h2>
            <p className="text-[9px] uppercase tracking-widest text-brand-400 font-bold">Order ID: {orderId}</p>
          </div>
          {step < 4 && (
            <button
              onClick={onClose}
              className="p-2 hover:bg-brand-100 text-brand-950 rounded-none transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Step Indicators */}
        {step < 4 && (
          <div className="bg-brand-50/50 py-3.5 px-6 border-b border-brand-150 flex justify-between items-center text-[10px]">
            <div className="flex gap-2 items-center">
              <span className={`font-mono text-[9px] ${
                step >= 1 ? 'text-brand-950 font-bold' : 'text-brand-400/50'
              }`}>[1]</span>
              <span className={`uppercase tracking-wider font-bold ${step === 1 ? 'text-brand-950' : 'text-brand-400/50'}`}>Shipping</span>
            </div>
            <div className="h-px bg-brand-200 flex-1 mx-4" />
            <div className="flex gap-2 items-center">
              <span className={`font-mono text-[9px] ${
                step >= 2 ? 'text-brand-950 font-bold' : 'text-brand-400/50'
              }`}>[2]</span>
              <span className={`uppercase tracking-wider font-bold ${step === 2 ? 'text-brand-950' : 'text-brand-400/50'}`}>Payment</span>
            </div>
            <div className="h-px bg-brand-200 flex-1 mx-4" />
            <div className="flex gap-2 items-center">
              <span className={`font-mono text-[9px] ${
                step >= 3 ? 'text-brand-950 font-bold' : 'text-brand-400/50'
              }`}>[3]</span>
              <span className={`uppercase tracking-wider font-bold ${step === 3 ? 'text-brand-950' : 'text-brand-400/50'}`}>Review</span>
            </div>
          </div>
        )}

        {/* Form area */}
        <div className="flex-1 overflow-y-auto p-6 md:p-8">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.form
                key="step1"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                onSubmit={handleNextStep}
                className="space-y-4"
              >
                <div className="flex items-center gap-2 text-brand-950 font-serif italic text-sm mb-4">
                  <MapPin className="w-4 h-4 text-brand-400" />
                  <h3>Where should we ship your GLOW skincare routine?</h3>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="text-[9px] uppercase font-bold tracking-[0.2em] text-brand-400 block mb-1">Full Name</label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="E.g., Alexander Mercer"
                      required
                      className="w-full p-3 bg-brand-50/50 border border-brand-200 rounded-none text-xs focus:outline-none focus:border-brand-400 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="text-[9px] uppercase font-bold tracking-[0.2em] text-brand-400 block mb-1">Email Address</label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="E.g., alex@glowbeauty.com"
                      required
                      className="w-full p-3 bg-brand-50/50 border border-brand-200 rounded-none text-xs focus:outline-none focus:border-brand-400 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="text-[9px] uppercase font-bold tracking-[0.2em] text-brand-400 block mb-1">Delivery Address</label>
                    <input
                      type="text"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="E.g., 405 Rose Gold Boulevard"
                      required
                      className="w-full p-3 bg-brand-50/50 border border-brand-200 rounded-none text-xs focus:outline-none focus:border-brand-400 transition-colors"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-[9px] uppercase font-bold tracking-[0.2em] text-brand-400 block mb-1">City</label>
                      <input
                        type="text"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="E.g., San Francisco"
                        required
                        className="w-full p-3 bg-brand-50/50 border border-brand-200 rounded-none text-xs focus:outline-none focus:border-brand-400 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="text-[9px] uppercase font-bold tracking-[0.2em] text-brand-400 block mb-1">Zip/Postal Code</label>
                      <input
                        type="text"
                        value={zip}
                        onChange={(e) => setZip(e.target.value)}
                        placeholder="E.g., 94105"
                        required
                        className="w-full p-3 bg-brand-50/50 border border-brand-200 rounded-none text-xs focus:outline-none focus:border-brand-400 transition-colors"
                      />
                    </div>
                  </div>
                </div>

                <div className="pt-6 border-t border-brand-100 flex justify-end">
                  <button
                    type="submit"
                    className="py-4 px-6 bg-brand-600 hover:bg-brand-700 text-white rounded-none text-[10px] uppercase tracking-[0.2em] font-bold flex items-center gap-1.5 transition-colors cursor-pointer font-sans"
                  >
                    Continue to Payment
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </motion.form>
            )}

            {step === 2 && (
              <motion.form
                key="step2"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                onSubmit={handleNextStep}
                className="space-y-4"
              >
                <div className="flex items-center gap-2 text-brand-950 font-serif italic text-sm mb-4">
                  <CreditCard className="w-4 h-4 text-brand-400" />
                  <h3>Enter your secure billing card details</h3>
                </div>

                <div className="bg-brand-650 rounded-none p-6 text-white flex flex-col justify-between h-[150px] relative overflow-hidden mb-6 bg-gradient-to-tr from-brand-600 to-brand-400 shadow-md">
                  <div className="flex justify-between items-start">
                    <span className="text-[9px] font-bold tracking-[0.25em] text-white/80 uppercase font-sans">GLOW ATELIER ELITE</span>
                    <span className="text-[8px] bg-white/15 text-white px-2 py-0.5 rounded-none font-bold uppercase tracking-widest font-sans">Rose gold card</span>
                  </div>
                  <div className="font-mono text-base tracking-[0.15em] my-2 text-white">
                    {cardNumber || '•••• •••• •••• ••••'}
                  </div>
                  <div className="flex justify-between items-end">
                    <div>
                      <span className="text-[7px] text-white/60 block uppercase tracking-wider font-sans">Card Holder</span>
                      <span className="text-xs tracking-wide uppercase font-medium">{name || 'YOUR FULL NAME'}</span>
                    </div>
                    <div className="text-right">
                      <span className="text-[7px] text-white/60 block uppercase tracking-wider font-sans">Expiry</span>
                      <span className="text-xs font-mono">{cardExpiry || 'MM/YY'}</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="text-[9px] uppercase font-bold tracking-[0.2em] text-brand-400 block mb-1">Card Number</label>
                    <input
                      type="text"
                      maxLength={19}
                      value={cardNumber}
                      onChange={(e) => {
                        const val = e.target.value.replace(/\s?/g, '').replace(/(\d{4})/g, '$1 ').trim();
                        setCardNumber(val);
                      }}
                      placeholder="4000 1234 5678 9010"
                      required
                      className="w-full p-3 bg-brand-50/50 border border-brand-200 rounded-none text-xs focus:outline-none focus:border-brand-400 transition-colors"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-[9px] uppercase font-bold tracking-[0.2em] text-brand-400 block mb-1">Expiration Date</label>
                      <input
                        type="text"
                        maxLength={5}
                        placeholder="MM/YY"
                        value={cardExpiry}
                        onChange={(e) => {
                          const val = e.target.value.replace(/\//g, '');
                          if (val.length >= 2) {
                            setCardExpiry(`${val.slice(0, 2)}/${val.slice(2, 4)}`);
                          } else {
                            setCardExpiry(val);
                          }
                        }}
                        required
                        className="w-full p-3 bg-brand-50/50 border border-brand-200 rounded-none text-xs focus:outline-none focus:border-brand-400 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="text-[9px] uppercase font-bold tracking-[0.2em] text-brand-400 block mb-1">CVV / Code</label>
                      <input
                        type="password"
                        maxLength={4}
                        placeholder="123"
                        value={cardCvv}
                        onChange={(e) => setCardCvv(e.target.value)}
                        required
                        className="w-full p-3 bg-brand-50/50 border border-brand-200 rounded-none text-xs focus:outline-none focus:border-brand-400 transition-colors"
                      />
                    </div>
                  </div>
                </div>

                <div className="pt-6 border-t border-brand-100 flex justify-between items-center mt-6">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="text-[10px] uppercase tracking-wider font-bold text-brand-400 hover:text-brand-600 flex items-center gap-1 cursor-pointer font-sans"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    Back to Shipping
                  </button>
                  <button
                    type="submit"
                    className="py-4 px-6 bg-brand-600 hover:bg-brand-700 text-white rounded-none text-[10px] uppercase tracking-[0.2em] font-bold flex items-center gap-1.5 transition-colors cursor-pointer font-sans"
                  >
                    Review Order
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </motion.form>
            )}

            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                className="space-y-6"
              >
                <div className="flex items-center gap-2 text-brand-950 font-serif italic text-sm mb-2">
                  <ShieldCheck className="w-4 h-4 text-brand-450" />
                  <h3>Review details and place your order securely</h3>
                </div>

                {/* Shipping & Payment summary summaries */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-brand-50/50 p-4 rounded-none border border-brand-200 text-xs">
                  <div>
                    <span className="font-bold text-brand-400 uppercase tracking-widest text-[8px] block mb-1.5 font-sans">Shipping Destination</span>
                    <p className="font-bold text-brand-950 font-sans">{name}</p>
                    <p className="text-brand-500 mt-0.5 font-sans">{address}, {city}, {zip}</p>
                    <p className="text-brand-500 mt-1 flex items-center gap-1 font-sans">
                      <Mail className="w-3 h-3 shrink-0" /> {email}
                    </p>
                  </div>
                  <div className="border-t md:border-t-0 md:border-l border-brand-100 pt-3 md:pt-0 md:pl-4">
                    <span className="font-bold text-brand-400 uppercase tracking-widest text-[8px] block mb-1.5 font-sans">Payment Method</span>
                    <p className="font-bold text-brand-950 flex items-center gap-1.5 font-sans">
                      <CreditCard className="w-3.5 h-3.5 text-brand-400" />
                      Card ending in {cardNumber.slice(-4) || '4000'}
                    </p>
                    <p className="text-brand-400 mt-0.5 font-sans">Secured Authorization</p>
                  </div>
                </div>

                {/* Items in basket */}
                <div>
                  <span className="font-bold text-brand-400 uppercase tracking-widest text-[8px] block mb-2 font-sans">Ritual Overview</span>
                  <div className="max-h-[140px] overflow-y-auto space-y-2 pr-1">
                    {cart.map((item) => {
                      const itemTitle = item.product?.name || item.bundle?.name || 'Glow Skincare Set';
                      const itemPrice = item.product?.price || item.bundle?.price || 0;
                      return (
                        <div key={item.id} className="flex justify-between items-center bg-brand-50/30 p-2.5 rounded-none border border-brand-100 text-xs">
                          <span className="text-brand-950 font-serif italic block truncate max-w-[280px]">
                            {itemTitle} <strong className="text-brand-300 font-mono font-bold">x{item.quantity}</strong>
                          </span>
                          <span className="font-bold text-brand-950 font-mono">${(itemPrice * item.quantity).toFixed(2)}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="border-t border-brand-200 pt-4 space-y-2.5 text-xs text-brand-500">
                  <div className="flex justify-between">
                    <span className="font-serif italic">Subtotal</span>
                    <span className="font-bold text-brand-950 font-mono">${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-serif italic">Premium Courier Service</span>
                    <span className="font-bold text-brand-950">
                      {shipping === 0 ? <span className="text-brand-500 font-serif italic font-bold">FREE</span> : <span className="font-mono">${shipping.toFixed(2)}</span>}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-serif italic">Estimated VAT/Tax</span>
                    <span className="font-bold text-brand-950 font-mono">${tax.toFixed(2)}</span>
                  </div>
                  <div className="border-t border-brand-200 pt-3 flex justify-between items-baseline text-sm">
                    <span className="text-[10px] uppercase font-bold tracking-widest text-brand-400 font-sans">Grand Total</span>
                    <span className="font-serif text-lg text-brand-600 font-bold font-mono">${total.toFixed(2)}</span>
                  </div>
                </div>

                <div className="pt-6 border-t border-brand-200 flex justify-between items-center">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="text-[10px] uppercase tracking-wider font-bold text-brand-400 hover:text-brand-600 flex items-center gap-1 cursor-pointer font-sans"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    Back to Payment
                  </button>
                  <button
                    id="place-order-final-btn"
                    type="button"
                    onClick={handlePlaceOrder}
                    className="py-4 px-8 bg-brand-600 hover:bg-brand-700 text-white rounded-none text-[10px] uppercase tracking-[0.2em] font-bold flex items-center gap-1.5 transition-colors cursor-pointer font-sans"
                  >
                    <ShieldCheck className="w-4 h-4" />
                    Place Secure Order
                  </button>
                </div>
              </motion.div>
            )}

            {step === 4 && (
              <motion.div
                key="step4"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-6 space-y-6"
              >
                <div className="w-16 h-16 bg-brand-50 text-brand-500 rounded-none flex items-center justify-center mx-auto mb-2 border border-brand-200">
                  <Check className="w-6 h-6 stroke-[2]" />
                </div>

                <div>
                  <span className="bg-brand-500 text-white text-[8px] font-bold px-3 py-1 rounded-none uppercase tracking-widest inline-block font-sans">
                    Order Placed Successfully
                  </span>
                  <h3 className="font-serif italic font-light text-3xl text-brand-950 mt-4">
                    Your beauty journey begins!
                  </h3>
                  <p className="text-xs text-brand-400 font-serif italic max-w-sm mx-auto mt-2 leading-relaxed">
                    We have successfully captured your secure order under reference <strong className="text-brand-950 font-mono font-bold">{orderId}</strong>. A boutique invoice has been sent to <strong className="text-brand-950">{email}</strong>.
                  </p>
                </div>

                {/* Delivery tracker animation simulation */}
                <div className="bg-[#FCF6F5]/50 border border-brand-200 rounded-none p-5 max-w-md mx-auto text-left space-y-4">
                  <h4 className="text-[8px] uppercase font-bold text-brand-400 tracking-widest font-sans">Atelier Preparation Progress</h4>
                  
                  <div className="relative pt-2">
                    <div className="absolute top-4 left-0 right-0 h-px bg-brand-200" />
                    <div className="absolute top-4 left-0 w-1/3 h-px bg-brand-400" />
                    
                    <div className="flex justify-between items-center relative z-10 text-[9px] font-sans">
                      <div className="flex flex-col items-center">
                        <span className="w-5 h-5 rounded-none bg-brand-500 text-white flex items-center justify-center font-bold">
                          <Truck className="w-3 h-3" />
                        </span>
                        <span className="font-bold text-brand-950 uppercase tracking-wider mt-1.5 text-[8px]">Sourcing</span>
                      </div>
                      <div className="flex flex-col items-center">
                        <span className="w-5 h-5 rounded-none bg-white text-brand-300 border border-brand-200 flex items-center justify-center font-bold">
                          2
                        </span>
                        <span className="font-bold text-brand-300 uppercase tracking-wider mt-1.5 text-[8px]">Transit</span>
                      </div>
                      <div className="flex flex-col items-center">
                        <span className="w-5 h-5 rounded-none bg-white text-brand-300 border border-brand-200 flex items-center justify-center font-bold">
                          3
                        </span>
                        <span className="font-bold text-brand-300 uppercase tracking-wider mt-1.5 text-[8px]">Delivered</span>
                      </div>
                    </div>
                  </div>

                  <p className="text-[10px] text-brand-400 text-center pt-3 font-serif italic">
                    Estimated arrival window: <strong className="text-brand-950">July 20 - July 22, 2026</strong> (Bespoke Courier Service).
                  </p>
                </div>

                <div className="pt-4">
                  <button
                    onClick={onClose}
                    className="py-4 px-8 bg-brand-600 hover:bg-brand-700 text-white rounded-none text-[10px] uppercase tracking-[0.2em] font-bold transition-colors cursor-pointer font-sans"
                  >
                    Return to Atelier
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}
