import { useState, useMemo } from 'react';
import { Product } from '../types';
import { Flower2, Droplet, Sparkles, Plus, Check, Shield, ShoppingBag } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface BundleBuilderProps {
  products: Product[];
  onAddCustomBundle: (products: Product[], bundleName: string, price: number) => void;
}

export default function BundleBuilder({ products, onAddCustomBundle }: BundleBuilderProps) {
  // Filter skincare products by steps
  const cleanserPods = useMemo(() => products.filter((p) => p.category === 'Cleanser'), [products]);
  const serumPods = useMemo(() => products.filter((p) => p.category === 'Serum'), [products]);
  const creamPods = useMemo(() => products.filter((p) => p.category === 'Cream'), [products]);

  const [selectedCleanser, setSelectedCleanser] = useState<Product | null>(products.find(p => p.id === 'rose-quartz-cleanser') || null);
  const [selectedSerum, setSelectedSerum] = useState<Product | null>(products.find(p => p.id === 'active-super-serum') || null);
  const [selectedCream, setSelectedCream] = useState<Product | null>(products.find(p => p.id === 'velvet-bounce-cream') || null);
  
  const [activeSlot, setActiveSlot] = useState<'cleanser' | 'serum' | 'cream'>('serum');
  const [customName, setCustomName] = useState('My Daily Radiant Routine');
  const [isAdded, setIsAdded] = useState(false);

  const activeProductsList = useMemo(() => {
    if (activeSlot === 'cleanser') return cleanserPods;
    if (activeSlot === 'serum') return serumPods;
    return creamPods;
  }, [activeSlot, cleanserPods, serumPods, creamPods]);

  const isSelected = (product: Product) => {
    if (selectedCleanser?.id === product.id) return true;
    if (selectedSerum?.id === product.id) return true;
    if (selectedCream?.id === product.id) return true;
    return false;
  };

  const handleSelectProduct = (product: Product) => {
    if (activeSlot === 'cleanser') {
      setSelectedCleanser(product);
    } else if (activeSlot === 'serum') {
      setSelectedSerum(product);
    } else {
      setSelectedCream(product);
    }
  };

  // Pricing calculations
  const originalTotal = useMemo(() => {
    let sum = 0;
    if (selectedCleanser) sum += selectedCleanser.price;
    if (selectedSerum) sum += selectedSerum.price;
    if (selectedCream) sum += selectedCream.price;
    return sum;
  }, [selectedCleanser, selectedSerum, selectedCream]);

  const discountRate = 0.15; // 15% discount for building a routine
  const discountedPrice = useMemo(() => {
    return originalTotal * (1 - discountRate);
  }, [originalTotal]);

  const savings = useMemo(() => {
    return originalTotal * discountRate;
  }, [originalTotal]);

  const handleAddBundleToCart = () => {
    const selectedList: Product[] = [];
    if (selectedCleanser) selectedList.push(selectedCleanser);
    if (selectedSerum) selectedList.push(selectedSerum);
    if (selectedCream) selectedList.push(selectedCream);

    if (selectedList.length === 0) return;

    onAddCustomBundle(selectedList, customName || 'Custom Glow Routine', discountedPrice);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 3000);
  };

  return (
    <section id="bundle-builder-studio" className="bg-brand-100/50 text-[#2C1B18] rounded-none p-8 md:p-12 border border-brand-200/50 overflow-hidden relative">
      
      {/* Decorative floral bloom backdrop */}
      <div className="absolute -top-10 -right-10 w-40 h-40 bg-brand-200/30 rounded-full blur-2xl pointer-events-none" />
      
      <div className="relative z-10">
        <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-4 mb-10 border-b border-brand-200/40 pb-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-[9px] uppercase tracking-[0.3em] font-black text-brand-400 block">
                // Personalized Skincare Science
              </span>
            </div>
            <h2 className="font-serif italic font-light text-3xl sm:text-4xl text-brand-600">
              Bespoke Routine Atelier
            </h2>
            <p className="text-brand-900/70 text-xs mt-2 max-w-xl font-serif italic leading-relaxed">
              Design your personalized three-step GLOW blueprint. Harmonize your Cleanser, Active Serum, and Whipped Cream to receive a custom <strong className="text-brand-900 font-bold">15% routine discount</strong>.
            </p>
          </div>
          <div className="bg-white border border-brand-200 px-5 py-3 text-right shrink-0">
            <span className="text-[9px] text-brand-400 block uppercase font-bold tracking-[0.2em]">Dynamic Savings</span>
            <span className="text-sm font-bold tracking-wider text-brand-500">15% ROUTINE REWARD</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* LEFT: 3 Slots Display */}
          <div className="lg:col-span-7 space-y-4">
            <h3 className="text-[10px] uppercase font-bold text-brand-400 tracking-[0.3em] mb-4 block">Your Skincare Blueprint</h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              
              {/* Step 1: Cleanser */}
              <button
                type="button"
                onClick={() => setActiveSlot('cleanser')}
                className={`flex flex-col items-center justify-center p-4 rounded-none border transition-all cursor-pointer relative h-[190px] w-full text-center ${
                  activeSlot === 'cleanser'
                    ? 'border-brand-400 bg-white shadow-[0_15px_30px_rgba(226,140,129,0.1)]'
                    : 'border-brand-200/30 bg-white/40 hover:bg-white/80'
                }`}
              >
                <div className="absolute top-3 left-3 flex items-center gap-1 text-[8px] text-brand-500 uppercase font-bold tracking-widest">
                  <Flower2 className="w-2.5 h-2.5 text-brand-400" />
                  Step 01 / Wash
                </div>
                {selectedCleanser ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center h-full pt-4"
                  >
                    <img
                      src={selectedCleanser.image}
                      alt={selectedCleanser.name}
                      referrerPolicy="no-referrer"
                      className="w-16 h-16 object-cover rounded-none mb-2 border border-brand-200"
                    />
                    <span className="text-[11px] font-serif italic text-brand-950 block line-clamp-1 font-medium">{selectedCleanser.name}</span>
                    <span className="text-[10px] text-brand-500 block font-mono font-bold">${selectedCleanser.price.toFixed(2)}</span>
                  </motion.div>
                ) : (
                  <div className="flex flex-col items-center justify-center h-full pt-4">
                    <div className="w-8 h-8 rounded-none border border-brand-200 flex items-center justify-center text-brand-400 mb-2">
                      <Plus className="w-4 h-4" />
                    </div>
                    <span className="text-[10px] tracking-wider uppercase font-bold text-brand-400">Select Cleanser</span>
                  </div>
                )}
              </button>

              {/* Step 2: Serum */}
              <button
                type="button"
                onClick={() => setActiveSlot('serum')}
                className={`flex flex-col items-center justify-center p-4 rounded-none border transition-all cursor-pointer relative h-[190px] w-full text-center ${
                  activeSlot === 'serum'
                    ? 'border-brand-400 bg-white shadow-[0_15px_30px_rgba(226,140,129,0.1)]'
                    : 'border-brand-200/30 bg-white/40 hover:bg-white/80'
                }`}
              >
                <div className="absolute top-3 left-3 flex items-center gap-1 text-[8px] text-brand-500 uppercase font-bold tracking-widest">
                  <Droplet className="w-2.5 h-2.5 text-brand-400" />
                  Step 02 / Treat
                </div>
                {selectedSerum ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center h-full pt-4"
                  >
                    <img
                      src={selectedSerum.image}
                      alt={selectedSerum.name}
                      referrerPolicy="no-referrer"
                      className="w-16 h-16 object-cover rounded-none mb-2 border border-brand-200"
                    />
                    <span className="text-[11px] font-serif italic text-brand-950 block line-clamp-1 font-medium">{selectedSerum.name}</span>
                    <span className="text-[10px] text-brand-500 block font-mono font-bold">${selectedSerum.price.toFixed(2)}</span>
                  </motion.div>
                ) : (
                  <div className="flex flex-col items-center justify-center h-full pt-4">
                    <div className="w-8 h-8 rounded-none border border-brand-200 flex items-center justify-center text-brand-400 mb-2">
                      <Plus className="w-4 h-4" />
                    </div>
                    <span className="text-[10px] tracking-wider uppercase font-bold text-brand-400">Select Serum</span>
                  </div>
                )}
              </button>

              {/* Step 3: Cream */}
              <button
                type="button"
                onClick={() => setActiveSlot('cream')}
                className={`flex flex-col items-center justify-center p-4 rounded-none border transition-all cursor-pointer relative h-[190px] w-full text-center ${
                  activeSlot === 'cream'
                    ? 'border-brand-400 bg-white shadow-[0_15px_30px_rgba(226,140,129,0.1)]'
                    : 'border-brand-200/30 bg-white/40 hover:bg-white/80'
                }`}
              >
                <div className="absolute top-3 left-3 flex items-center gap-1 text-[8px] text-brand-500 uppercase font-bold tracking-widest">
                  <Shield className="w-2.5 h-2.5 text-brand-400" />
                  Step 03 / Lock
                </div>
                {selectedCream ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center h-full pt-4"
                  >
                    <img
                      src={selectedCream.image}
                      alt={selectedCream.name}
                      referrerPolicy="no-referrer"
                      className="w-16 h-16 object-cover rounded-none mb-2 border border-brand-200"
                    />
                    <span className="text-[11px] font-serif italic text-brand-950 block line-clamp-1 font-medium">{selectedCream.name}</span>
                    <span className="text-[10px] text-brand-500 block font-mono font-bold">${selectedCream.price.toFixed(2)}</span>
                  </motion.div>
                ) : (
                  <div className="flex flex-col items-center justify-center h-full pt-4">
                    <div className="w-8 h-8 rounded-none border border-brand-200 flex items-center justify-center text-brand-400 mb-2">
                      <Plus className="w-4 h-4" />
                    </div>
                    <span className="text-[10px] tracking-wider uppercase font-bold text-brand-400">Select Cream</span>
                  </div>
                )}
              </button>

            </div>

            {/* SELECTION TRAY: Horizontal list of items for active slot */}
            <div className="bg-white rounded-none p-5 border border-brand-200">
              <div className="flex items-center justify-between mb-4 pb-2 border-b border-brand-100">
                <span className="text-[9px] font-bold text-brand-400 uppercase tracking-[0.2em]">
                  Equip Step: {activeSlot === 'cleanser' ? 'Hydrate & Cleanse' : activeSlot === 'serum' ? 'Treat & Brighten' : 'Moisturize & Lock'}
                </span>
                <span className="text-[9px] uppercase tracking-wider text-brand-300 font-bold">Tap to add</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {activeProductsList.map((product) => {
                  const equipped = isSelected(product);
                  return (
                    <div
                      key={product.id}
                      onClick={() => handleSelectProduct(product)}
                      className={`p-3 rounded-none border flex items-center gap-3 transition-all cursor-pointer relative overflow-hidden ${
                        equipped
                          ? 'border-brand-400 bg-brand-50'
                          : 'border-brand-100 bg-[#FCF6F5]/50 hover:border-brand-200'
                      }`}
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        referrerPolicy="no-referrer"
                        className="w-12 h-12 object-cover rounded-none shrink-0 border border-brand-100"
                      />
                      <div className="min-w-0">
                        <span className="text-xs font-serif italic text-brand-950 block truncate font-medium">{product.name}</span>
                        <span className="text-[10px] text-brand-500 block font-mono font-bold">${product.price.toFixed(2)}</span>
                      </div>

                      {equipped && (
                        <div className="absolute right-2 top-2 bg-brand-400 text-white rounded-none p-0.5">
                          <Check className="w-3 h-3" />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

          </div>

          {/* RIGHT: Pricing & Naming Summary Card */}
          <div className="lg:col-span-5 bg-white p-6 sm:p-8 rounded-none border border-brand-200 relative">
            <h3 className="text-[10px] uppercase font-bold text-brand-400 tracking-[0.3em] mb-6">Atelier Summary</h3>
            
            <div className="mb-6">
              <label htmlFor="bundle-name-input" className="text-[9px] uppercase font-bold tracking-[0.25em] text-brand-400 block mb-2">
                Bespoke Routine Title //
              </label>
              <input
                id="bundle-name-input"
                type="text"
                value={customName}
                onChange={(e) => setCustomName(e.target.value)}
                placeholder="E.g., Radiant Morning Routine"
                className="w-full bg-[#FCF6F5] text-xs font-serif italic text-brand-950 px-4 py-3 rounded-none border border-brand-200 focus:outline-none focus:border-brand-400 transition-colors"
              />
            </div>

            <div className="border-t border-brand-100 my-4 pt-4 space-y-3 text-xs">
              <div className="flex justify-between items-baseline gap-2">
                <span className="text-brand-400 uppercase tracking-wider text-[9px] font-bold">01 / Cleanser</span>
                <span className="font-serif italic text-brand-950 text-right truncate max-w-[180px] font-medium">
                  {selectedCleanser ? `${selectedCleanser.name}` : 'None selected'}
                </span>
              </div>
              <div className="flex justify-between items-baseline gap-2">
                <span className="text-brand-400 uppercase tracking-wider text-[9px] font-bold">02 / Serum</span>
                <span className="font-serif italic text-brand-950 text-right truncate max-w-[180px] font-medium">
                  {selectedSerum ? `${selectedSerum.name}` : 'None selected'}
                </span>
              </div>
              <div className="flex justify-between items-baseline gap-2">
                <span className="text-brand-400 uppercase tracking-wider text-[9px] font-bold">03 / Cream</span>
                <span className="font-serif italic text-brand-950 text-right truncate max-w-[180px] font-medium">
                  {selectedCream ? `${selectedCream.name}` : 'None selected'}
                </span>
              </div>
              
              <div className="border-t border-brand-100 my-2 pt-2" />

              <div className="flex justify-between text-brand-400 text-[11px] font-serif italic font-medium">
                <span>Routine Subtotal</span>
                <span className="font-mono font-bold">${originalTotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-brand-500 font-serif italic text-[11px] font-medium">
                <span>Atelier Discount (15% Off)</span>
                <span className="font-mono font-bold">-${savings.toFixed(2)}</span>
              </div>
            </div>

            <div className="border-t border-brand-100 my-6 pt-6 flex justify-between items-baseline">
              <span className="text-[10px] uppercase font-bold tracking-widest text-brand-400">Total Routine Price</span>
              <div className="text-right">
                <span className="text-2xl font-serif text-brand-600 font-bold block">
                  ${discountedPrice.toFixed(2)}
                </span>
                <span className="text-[9px] uppercase tracking-wider font-bold text-brand-500 block mt-1">Instant saving of ${savings.toFixed(2)}</span>
              </div>
            </div>

            <button
              id="add-custom-bundle-to-cart-btn"
              type="button"
              disabled={!selectedCleanser && !selectedSerum && !selectedCream}
              onClick={handleAddBundleToCart}
              className={`w-full py-4 px-4 rounded-none font-bold text-[10px] uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-2 cursor-pointer ${
                isAdded
                  ? 'bg-brand-500 text-white'
                  : 'bg-brand-600 text-white hover:bg-brand-700'
              }`}
            >
              <AnimatePresence mode="wait">
                {isAdded ? (
                  <motion.span
                    key="added"
                    initial={{ y: 5, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -5, opacity: 0 }}
                    className="flex items-center gap-2"
                  >
                    <Check className="w-3.5 h-3.5" />
                    Routine added to Bag!
                  </motion.span>
                ) : (
                  <motion.span
                    key="normal"
                    initial={{ y: 5, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -5, opacity: 0 }}
                    className="flex items-center gap-2"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    Add Routine to Bag
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}
