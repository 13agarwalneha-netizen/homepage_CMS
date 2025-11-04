
import React, { useState, useEffect, useCallback } from 'react';
import type { Product, LifecycleState, Template } from './types';
import type { HighlightableField } from './types';
import { INITIAL_PRODUCTS, INITIAL_TEMPLATES } from './constants';
import ProductPanel from './components/ProductPanel';
import PreviewCanvas from './components/PreviewCanvas';
import InspectorPanel from './components/InspectorPanel';

export default function App() {
  const [products] = useState<Product[]>(INITIAL_PRODUCTS);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(products[0]);
  const [selectedState, setSelectedState] = useState<LifecycleState | null>(products[0].states[0]);
  const [currentTemplate, setCurrentTemplate] = useState<Template | null>(null);
  const [originalTemplate, setOriginalTemplate] = useState<Template | null>(null);
  const [highlightedField, setHighlightedField] = useState<HighlightableField | null>(null);

  useEffect(() => {
    if (selectedProduct && selectedState) {
      const template = INITIAL_TEMPLATES.find(t => t.product === selectedProduct.name && t.stateId === selectedState.id);
      if (template) {
        const deepCopy = JSON.parse(JSON.stringify(template));
        setCurrentTemplate(deepCopy);
        setOriginalTemplate(JSON.parse(JSON.stringify(template)));
      }
    } else {
      setCurrentTemplate(null);
      setOriginalTemplate(null);
    }
  }, [selectedProduct, selectedState]);

  const handleProductSelect = useCallback((product: Product) => {
    setSelectedProduct(product);
    setSelectedState(product.states[0] || null);
    setHighlightedField(null);
  }, []);

  const handleStateSelect = useCallback((state: LifecycleState) => {
    setSelectedState(state);
    setHighlightedField(null);
  }, []);

  const handleTemplateUpdate = useCallback((updatedTemplate: Template) => {
    setCurrentTemplate(updatedTemplate);
  }, []);

  const handleReset = useCallback(() => {
    if (originalTemplate) {
        setCurrentTemplate(JSON.parse(JSON.stringify(originalTemplate)));
    }
  }, [originalTemplate]);

  const handleSave = useCallback(() => {
    if (currentTemplate) {
      console.log('Saving template:', JSON.stringify(currentTemplate, null, 2));
      alert('Template data saved to console!');
    }
  }, [currentTemplate]);

  const handleFieldHighlight = useCallback((field: HighlightableField | null) => {
    setHighlightedField(field);
  }, []);


  return (
    <div className="bg-slate-50 min-h-screen font-sans text-slate-800 flex flex-col">
      <header className="bg-white border-b border-slate-200 shadow-sm sticky top-0 z-20">
        <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <h1 className="text-xl font-bold text-slate-900">Product Lifecycle Editor</h1>
          <div className="flex items-center gap-3">
            <button
              onClick={handleReset}
              disabled={!currentTemplate}
              className="px-4 py-2 text-sm font-semibold text-slate-700 bg-white rounded-md border border-slate-300 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              Reset
            </button>
            <button
              onClick={handleSave}
              disabled={!currentTemplate}
              className="px-4 py-2 text-sm font-semibold text-white bg-brand-blue-600 rounded-md hover:bg-brand-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              Save
            </button>
          </div>
        </div>
      </header>

      <main className="flex-grow grid grid-cols-1 lg:grid-cols-12 gap-6 p-6 max-w-screen-2xl mx-auto w-full">
        <div className="lg:col-span-3">
          <ProductPanel
            products={products}
            selectedProduct={selectedProduct}
            selectedState={selectedState}
            onProductSelect={handleProductSelect}
            onStateSelect={handleStateSelect}
          />
        </div>

        <div className="lg:col-span-5 flex items-start justify-center pt-16">
            {currentTemplate ? (
              <PreviewCanvas template={currentTemplate} onFieldHighlight={handleFieldHighlight} />
            ) : (
                <div className="text-center text-slate-500">
                    <p>Select a product and state to begin editing.</p>
                </div>
            )}
        </div>
        
        <div className="lg:col-span-4">
            {currentTemplate ? (
                <InspectorPanel 
                    template={currentTemplate} 
                    onUpdate={handleTemplateUpdate}
                    highlightedField={highlightedField}
                    onFieldHighlight={handleFieldHighlight}
                />
            ) : (
                <div className="bg-white rounded-lg border border-slate-200 h-full p-6 flex items-center justify-center">
                    <p className="text-slate-400">Editing controls will appear here.</p>
                </div>
            )}
        </div>
      </main>
    </div>
  );
}