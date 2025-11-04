
import React from 'react';
import type { Product, LifecycleState } from '../types';

interface ProductPanelProps {
  products: Product[];
  selectedProduct: Product | null;
  selectedState: LifecycleState | null;
  onProductSelect: (product: Product) => void;
  onStateSelect: (state: LifecycleState) => void;
}

const ProductCard: React.FC<{ product: Product, isSelected: boolean, onSelect: () => void }> = ({ product, isSelected, onSelect }) => {
  const Icon = product.icon;
  return (
    <button
      onClick={onSelect}
      className={`w-full flex items-center p-4 rounded-lg border transition-all duration-200 ${
        isSelected
          ? 'bg-brand-blue-50 border-brand-blue-500 shadow-sm'
          : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50'
      }`}
    >
      <div className={`p-2 rounded-lg ${isSelected ? 'bg-brand-blue-100' : 'bg-slate-100'}`}>
        <Icon className={`w-6 h-6 ${isSelected ? 'text-brand-blue-600' : 'text-slate-500'}`} />
      </div>
      <div className="ml-4 text-left">
        <p className="font-semibold text-slate-800">{product.name}</p>
        <p className="text-sm text-slate-500">{product.states.length} states</p>
      </div>
    </button>
  );
};

const StateListItem: React.FC<{ state: LifecycleState, isSelected: boolean, onSelect: () => void }> = ({ state, isSelected, onSelect }) => (
  <button
    onClick={onSelect}
    className={`w-full text-left px-4 py-3 rounded-md text-sm font-medium transition-colors ${
      isSelected
        ? 'bg-brand-blue-100 text-brand-blue-700'
        : 'text-slate-600 hover:bg-slate-100'
    }`}
  >
    {state.name}
  </button>
);


export default function ProductPanel({ products, selectedProduct, selectedState, onProductSelect, onStateSelect }: ProductPanelProps) {
  return (
    <div className="bg-white rounded-lg border border-slate-200 p-4 space-y-4 h-full">
      {!selectedProduct && (
        <h2 className="text-lg font-semibold text-slate-900 px-2">Products</h2>
      )}
      <div className="space-y-2">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            isSelected={selectedProduct?.id === product.id}
            onSelect={() => onProductSelect(product)}
          />
        ))}
      </div>
      
      {selectedProduct && (
        <>
          <div className="border-t border-slate-200 my-4"></div>
          <div>
            <h3 className="text-base font-semibold text-slate-700 px-2 mb-2">{selectedProduct.name} States</h3>
            <div className="space-y-1">
              {selectedProduct.states.map((state) => (
                <StateListItem
                  key={state.id}
                  state={state}
                  isSelected={selectedState?.id === state.id}
                  onSelect={() => onStateSelect(state)}
                />
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
