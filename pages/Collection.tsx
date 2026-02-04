
import React from 'react';
import ProductCard from '../components/ProductCard';
import { FEATURED_PRODUCTS } from '../constants';

// Doubling the products for demo purposes to fill the grid
const ALL_PRODUCTS = [...FEATURED_PRODUCTS, ...FEATURED_PRODUCTS.map(p => ({...p, id: p.id + '_dup', name: p.name + ' II'}))];

const Collection: React.FC = () => {
  return (
    <div className="min-h-screen bg-sakhi-subtle animate-fade-in">
      <div className="bg-white py-12 border-b border-sakhi-dark/5">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="font-serif text-5xl text-sakhi-dark mb-4">Our Collections</h1>
          <p className="text-stone-500 max-w-2xl mx-auto font-light">
            Explore our range of handcrafted ethnic wear. From regal Anarkalis to contemporary Lehengas, find the attire that speaks to you.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {ALL_PRODUCTS.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Collection;
