
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Product } from '../types';
import { ArrowRight } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const navigate = useNavigate();

  const handleCustomize = () => {
    navigate(`/order?product=${encodeURIComponent(product.name)}`);
  };

  return (
    <div className="group relative bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 ease-out border border-sakhi-dark/5">
      {/* Image Container */}
      <div className="aspect-[3/4] w-full overflow-hidden bg-sakhi-subtle relative">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
        />
        {/* Overlay on Hover */}
        <div className="absolute inset-0 bg-sakhi-dark/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <button
            onClick={handleCustomize}
            className="translate-y-4 group-hover:translate-y-0 transition-transform duration-300 bg-white text-sakhi-dark px-6 py-3 rounded-full font-serif text-sm tracking-wide shadow-lg hover:bg-sakhi-dark hover:text-white flex items-center gap-2"
          >
            Customize Now <ArrowRight size={14} />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 text-center">
        <div className="text-[10px] uppercase tracking-widest text-sakhi-light mb-2">{product.category}</div>
        <h3 className="font-serif text-xl text-sakhi-dark mb-2 group-hover:text-sakhi-accent transition-colors">
          {product.name}
        </h3>
        <p className="text-stone-500 text-sm line-clamp-2 mb-4 font-light">
          {product.description}
        </p>
        <div className="flex items-center justify-center gap-2 font-serif text-lg text-sakhi-dark font-medium border-t border-sakhi-dark/10 pt-4 w-1/2 mx-auto">
          <span className="text-xs font-sans text-stone-400 font-normal">Starts from</span>
          ${product.price}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
