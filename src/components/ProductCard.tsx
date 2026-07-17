import { Product } from '../types';
import { Star, ShoppingCart, Eye } from 'lucide-react';
import { motion } from 'motion/react';

interface ProductCardProps {
  key?: string | number;
  product: Product;
  onAddToCart: (product: Product, quantity: number, color?: string) => void;
  onBuyNow: (product: Product) => void;
  onViewDetails: (product: Product) => void;
}

export default function ProductCard({
  product,
  onAddToCart,
  onBuyNow,
  onViewDetails
}: ProductCardProps) {
  return (
    <motion.div
      id={`product-card-${product.id}`}
      layout
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.3 }}
      className="group relative flex flex-col bg-white rounded-none overflow-hidden p-6 border border-brand-200/30 hover:border-brand-300/80 transition-all duration-300 hover:shadow-[0_15px_40px_rgba(226,140,129,0.06)]"
    >
      {/* Category Badge & Tags */}
      <div className="flex justify-between items-center mb-4">
        <div className="flex gap-1">
          {product.isNew && (
            <span className="text-[9px] uppercase font-bold tracking-widest bg-brand-400 text-white px-2.5 py-1 rounded-none">
              New
            </span>
          )}
          {product.isBestSeller && (
            <span className="text-[9px] uppercase font-bold tracking-widest bg-brand-600 text-white px-2.5 py-1 rounded-none">
              Bestseller
            </span>
          )}
        </div>
        <span className="text-[9px] uppercase tracking-widest text-brand-500 bg-brand-100/60 px-2.5 py-1 rounded-none font-bold">
          {product.category}
        </span>
      </div>

      {/* Product Image Panel */}
      <div 
        className="relative aspect-square w-full rounded-none overflow-hidden bg-[#FCF6F5]/50 flex items-center justify-center mb-5 cursor-pointer border border-brand-200/40" 
        onClick={() => onViewDetails(product)}
      >
        <img
          src={product.image}
          alt={product.name}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        
        {/* Quick View Button */}
        <div className="absolute inset-0 bg-[#FCF6F5]/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity duration-300">
          <button 
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onViewDetails(product);
            }}
            className="py-3 px-5 bg-white border border-brand-200 text-brand-950 text-[10px] uppercase tracking-[0.2em] font-bold shadow-xs rounded-none hover:bg-brand-50 transition-all duration-300 flex items-center gap-2"
          >
            <Eye className="w-3.5 h-3.5 text-brand-400" />
            Quick View
          </button>
        </div>
      </div>

      {/* Product Details */}
      <div className="flex flex-col flex-grow">
        <h3 
          className="font-serif italic font-light text-xl text-brand-950 hover:opacity-75 cursor-pointer line-clamp-1 mb-2 leading-none font-semibold"
          onClick={() => onViewDetails(product)}
        >
          {product.name}
        </h3>

        {/* Rating Block */}
        <div className="flex items-center gap-1.5 mb-4 text-[10px] text-brand-500 uppercase tracking-wider font-bold">
          <div className="flex items-center text-brand-400">
            <Star className="w-3 h-3 fill-current" />
          </div>
          <span className="font-bold text-brand-950">{product.rating.toFixed(1)}</span>
          <span className="text-[9px] text-brand-400">({product.reviewsCount} reviews)</span>
        </div>

        {/* Price & Actions Row */}
        <div className="mt-auto pt-2 border-t border-brand-100">
          <div className="flex justify-between items-baseline mb-4">
            <div className="flex items-center gap-2">
              <span className="text-lg font-serif text-brand-650 font-bold">
                ${product.price.toFixed(2)}
              </span>
              {product.originalPrice && (
                <span className="text-xs text-brand-400 line-through font-mono">
                  ${product.originalPrice.toFixed(2)}
                </span>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              id={`add-to-cart-btn-${product.id}`}
              type="button"
              onClick={() => onAddToCart(product, 1)}
              className="py-3 px-2 bg-white hover:bg-brand-50 text-brand-950 font-bold text-[10px] uppercase tracking-[0.15em] border border-brand-200 rounded-none transition-all duration-200 flex items-center justify-center gap-1 cursor-pointer"
            >
              Add To Bag
            </button>
            <button
              id={`buy-now-btn-${product.id}`}
              type="button"
              onClick={() => onBuyNow(product)}
              className="py-3 px-2 bg-brand-600 hover:bg-brand-700 text-white font-bold text-[10px] uppercase tracking-[0.15em] rounded-none transition-colors duration-200 cursor-pointer"
            >
              Buy Now
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
