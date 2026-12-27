import React from 'react';
import PricingShowcase from '../components/PricingShowcase';

const Pricing: React.FC = () => {
  return (
    <div className="min-h-screen bg-bgDark py-12 px-4 pb-32">
      <div className="container mx-auto max-w-5xl">
        <div className="text-center mb-12">
          <span className="text-accent text-xs font-bold tracking-widest uppercase mb-2 block">
            Información
          </span>
          <h1 className="text-3xl md:text-5xl font-serif font-bold text-white mb-6">
            Precios
          </h1>
          <div className="h-1 w-24 bg-accent mx-auto rounded-full mt-6"></div>
        </div>

        <PricingShowcase variant="page" />
      </div>
    </div>
  );
};

export default Pricing;
