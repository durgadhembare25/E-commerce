
import React from 'react';
import { Product, UserAction } from '../types';
import { Heart, ShoppingCart, Eye } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  onAction: (productId: string, type: UserAction['type']) => void;
  isLiked?: boolean;
  isInCart?: boolean;
}

const ProductCard: React.FC<ProductCardProps> = ({ 
  product, 
  onAction, 
  isLiked, 
  isInCart 
}) => {
  // Format price using Indian Number System
  const formattedPrice = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(product.price);

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden group hover:shadow-md transition-all duration-300">
      <div className="relative aspect-square overflow-hidden bg-slate-100">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute top-2 right-2 flex flex-col gap-2">
          <button 
            onClick={() => onAction(product.id, 'like')}
            className={`p-2 rounded-full shadow-lg backdrop-blur-md transition-colors ${
              isLiked ? 'bg-red-500 text-white' : 'bg-white/80 text-slate-600 hover:text-red-500'
            }`}
          >
            <Heart size={18} fill={isLiked ? 'currentColor' : 'none'} />
          </button>
        </div>
      </div>
      
      <div className="p-4">
        <div className="flex justify-between items-start mb-1">
          <span className="text-xs font-semibold uppercase tracking-wider text-indigo-600">{product.category}</span>
          <span className="text-lg font-bold text-slate-900">{formattedPrice}</span>
        </div>
        <h3 className="font-semibold text-slate-800 line-clamp-1 mb-2">{product.name}</h3>
        <p className="text-sm text-slate-500 line-clamp-2 mb-4 h-10">{product.description}</p>
        
        <div className="flex gap-2 mt-auto">
          <button 
            onClick={() => onAction(product.id, 'view')}
            className="flex-1 flex items-center justify-center gap-2 py-2 px-3 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-sm font-medium transition-colors"
          >
            <Eye size={16} /> View
          </button>
          <button 
            onClick={() => onAction(product.id, 'cart')}
            className={`flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-lg text-sm font-medium transition-colors ${
              isInCart 
                ? 'bg-green-100 text-green-700 border border-green-200' 
                : 'bg-indigo-600 hover:bg-indigo-700 text-white'
            }`}
          >
            <ShoppingCart size={16} /> {isInCart ? 'In Cart' : 'Add to Cart'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
