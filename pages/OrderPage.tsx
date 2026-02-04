
import React, { useEffect } from 'react';
import CustomOrderForm from '../components/CustomOrderForm';

const OrderPage: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-sakhi-subtle py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="font-serif text-4xl md:text-5xl text-sakhi-dark mb-4">Bespoke Order</h1>
          <p className="text-stone-600 font-light">
            Fill in your details below to place a custom order. We will review your requirements and contact you to finalize the design.
          </p>
        </div>
        
        <CustomOrderForm />
      </div>
    </div>
  );
};

export default OrderPage;
