import React, { useState, useEffect } from 'react';
import type { Template, HighlightableField } from '../types';
import { TILE_ICONS, TEXT_LIMITS } from '../constants';
import ColorPicker from './ColorPicker';

interface InspectorPanelProps {
  template: Template;
  onUpdate: (template: Template) => void;
  highlightedField: HighlightableField | null;
  onFieldHighlight: (field: HighlightableField | null) => void;
}

const Section: React.FC<{ title: string, field: HighlightableField, highlightedField: HighlightableField | null, onHighlight: (field: HighlightableField | null) => void, children: React.ReactNode }> = 
({ title, field, highlightedField, onHighlight, children }) => {
  const isHighlighted = highlightedField === field;
  return (
    <div 
      className={`p-4 border-b border-slate-200 transition-all duration-300 rounded-md ${isHighlighted ? 'bg-brand-blue-50 ring-2 ring-brand-blue-300' : ''}`}
      onFocusCapture={() => onHighlight(field)}
    >
      <h3 className="font-semibold text-slate-800 mb-3">{title}</h3>
      <div className="space-y-3">
        {children}
      </div>
    </div>
  );
};

interface LabeledInputProps {
  label: string;
  children: React.ReactNode;
  maxLength?: number;
  currentLength?: number;
}

const LabeledInput: React.FC<LabeledInputProps> = ({ label, children, maxLength, currentLength }) => (
  <div>
    <div className="flex justify-between items-center mb-1">
      <label className="block text-sm font-medium text-slate-600">{label}</label>
      {maxLength !== undefined && currentLength !== undefined && (
        <span className={`text-xs font-mono ${currentLength > maxLength ? 'text-red-500' : 'text-slate-400'}`}>
          {currentLength}/{maxLength}
        </span>
      )}
    </div>
    {children}
  </div>
);

const TextInput: React.FC<React.InputHTMLAttributes<HTMLInputElement>> = (props) => (
  <input {...props} className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md shadow-sm focus:ring-brand-blue-500 focus:border-brand-blue-500" />
);

const IconPicker: React.FC<{
  selectedIcon: string;
  onSelect: (icon: string) => void;
}> = ({ selectedIcon, onSelect }) => {
  const isCustom = selectedIcon.startsWith('data:image');
  const [tab, setTab] = useState<'library' | 'upload'>(isCustom ? 'upload' : 'library');

  useEffect(() => {
    setTab(selectedIcon.startsWith('data:image') ? 'upload' : 'library');
  }, [selectedIcon]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        onSelect(event.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveCustom = () => {
    onSelect(Object.keys(TILE_ICONS)[0]);
  }

  return (
    <div>
      <div className="flex border-b border-slate-200 mb-3">
        <button 
          onClick={() => setTab('library')}
          className={`px-4 py-2 text-sm font-medium ${tab === 'library' ? 'border-b-2 border-brand-blue-500 text-brand-blue-600' : 'text-slate-500 hover:text-slate-700'}`}
        >
          Library
        </button>
        <button 
          onClick={() => setTab('upload')}
          className={`px-4 py-2 text-sm font-medium ${tab === 'upload' ? 'border-b-2 border-brand-blue-500 text-brand-blue-600' : 'text-slate-500 hover:text-slate-700'}`}
        >
          Upload
        </button>
      </div>

      {tab === 'library' && (
        <div className="grid grid-cols-6 gap-2">
          {Object.entries(TILE_ICONS).map(([name, Icon]) => (
            <button
              key={name}
              onClick={() => onSelect(name)}
              className={`flex items-center justify-center p-2 rounded-lg border-2 transition-colors ${selectedIcon === name ? 'border-brand-blue-500 bg-brand-blue-50' : 'border-slate-200 hover:border-slate-300'}`}
            >
              <Icon className="w-6 h-6 text-slate-600" />
            </button>
          ))}
        </div>
      )}

      {tab === 'upload' && (
        <div className="space-y-3">
          <label className="w-full flex flex-col items-center px-4 py-6 bg-white text-brand-blue-600 rounded-lg shadow-sm tracking-wide border border-blue-200 cursor-pointer hover:bg-brand-blue-50 hover:text-brand-blue-700">
            <svg className="w-8 h-8" fill="currentColor" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                <path d="M16.88 9.1A4 4 0 0 1 16 17H5a5 5 0 0 1-1-9.9V7a3 3 0 0 1 4.52-2.59A4.98 4.98 0 0 1 17 8c0 .38-.04.74-.12 1.1zM11 11h3l-4 4-4-4h3v-3h2v3z" />
            </svg>
            <span className="mt-2 text-sm leading-normal">Select an icon file</span>
            <input type='file' className="hidden" accept="image/*" onChange={handleFileChange} />
          </label>
          <p className="text-xs text-slate-500 text-center">For best results (color matching), use an SVG.</p>
          {isCustom && (
            <div className="flex items-center justify-center gap-4 p-2 bg-slate-100 rounded-md">
                <img src={selectedIcon} alt="Custom icon preview" className="w-8 h-8"/>
                <button onClick={handleRemoveCustom} className="text-sm text-red-600 hover:underline">Remove</button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};


export default function InspectorPanel({ template, onUpdate, highlightedField, onFieldHighlight }: InspectorPanelProps) {
  const { components } = template;

  const handleChange = <K extends keyof Template['components']>(
    key: K,
    value: Template['components'][K]
  ) => {
    onUpdate({
      ...template,
      components: {
        ...template.components,
        [key]: value,
      },
    });
  };

  const handleNestedChange = <
    K extends 'cta' | 'tag' | 'background' | 'header' | 'subHeader',
    NK extends keyof Template['components'][K]
  >(
    key: K,
    nestedKey: NK,
    value: Template['components'][K][NK]
  ) => {
    handleChange(key, {
      ...template.components[key],
      [nestedKey]: value,
    });
  };
  
  const handleBackgroundImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = (event) => {
            handleNestedChange('background', 'url', event.target?.result as string);
        };
        reader.readAsDataURL(file);
    }
  };

  const handleRemoveBackgroundImage = () => {
      handleNestedChange('background', 'url', '');
  };

  return (
    <div className="bg-white rounded-lg border border-slate-200 h-full overflow-y-auto">
      <div className="p-4 border-b border-slate-200">
        <h2 className="text-lg font-semibold text-slate-900">Inspector</h2>
        <p className="text-sm text-slate-500">{template.product} / {template.stateName}</p>
      </div>
      
      <div className="divide-y divide-slate-200">
        <Section title="Text Content" field="header" highlightedField={highlightedField} onHighlight={onFieldHighlight}>
          <div className='space-y-3'>
            <LabeledInput label="Header Text" maxLength={TEXT_LIMITS.header} currentLength={components.header.text.length}>
              <TextInput
                type="text"
                value={components.header.text}
                onChange={(e) => handleNestedChange('header', 'text', e.target.value)}
                onFocus={() => onFieldHighlight('header')}
                maxLength={TEXT_LIMITS.header}
              />
            </LabeledInput>
            <LabeledInput label="Header Color">
              <ColorPicker 
                color={components.header.color} 
                onChange={(color) => handleNestedChange('header', 'color', color)}
                otherColor="#ffffff"
              />
            </LabeledInput>
          </div>
          
          <div className="pt-4 mt-4 border-t border-slate-200 space-y-3">
            <LabeledInput label="Subheader Text" maxLength={TEXT_LIMITS.subHeader} currentLength={components.subHeader.text.length}>
              <TextInput
                type="text"
                value={components.subHeader.text}
                onChange={(e) => handleNestedChange('subHeader', 'text', e.target.value)}
                onFocus={() => onFieldHighlight('subHeader')}
                maxLength={TEXT_LIMITS.subHeader}
              />
            </LabeledInput>
            <LabeledInput label="Subheader Color">
              <ColorPicker 
                color={components.subHeader.color} 
                onChange={(color) => handleNestedChange('subHeader', 'color', color)}
                otherColor="#ffffff"
              />
            </LabeledInput>
          </div>
        </Section>
        
        <Section title="Icon" field="icon" highlightedField={highlightedField} onHighlight={onFieldHighlight}>
          <IconPicker 
            selectedIcon={components.icon}
            onSelect={(icon) => handleChange('icon', icon)}
          />
        </Section>

        <Section title="Call to Action" field="cta" highlightedField={highlightedField} onHighlight={onFieldHighlight}>
            <LabeledInput label="Button Text" maxLength={TEXT_LIMITS.cta} currentLength={components.cta.text.length}>
              <TextInput
                type="text"
                value={components.cta.text}
                onChange={(e) => handleNestedChange('cta', 'text', e.target.value)}
                maxLength={TEXT_LIMITS.cta}
              />
            </LabeledInput>
            <LabeledInput label="Link/Deeplink">
              <TextInput
                type="text"
                value={components.cta.link}
                onChange={(e) => handleNestedChange('cta', 'link', e.target.value)}
              />
            </LabeledInput>
        </Section>

        <Section title="Tag" field="tag" highlightedField={highlightedField} onHighlight={onFieldHighlight}>
           <LabeledInput label="Tag Text" maxLength={TEXT_LIMITS.tag} currentLength={components.tag.text.length}>
              <TextInput
                type="text"
                value={components.tag.text}
                onChange={(e) => handleNestedChange('tag', 'text', e.target.value)}
                maxLength={TEXT_LIMITS.tag}
              />
            </LabeledInput>
            <LabeledInput label="Tag Text Color">
              <ColorPicker 
                color={components.tag.color} 
                onChange={(color) => handleNestedChange('tag', 'color', color)}
                otherColor="#f1f5f9"
              />
            </LabeledInput>
        </Section>

        <Section title="Background" field="background" highlightedField={highlightedField} onHighlight={onFieldHighlight}>
            <LabeledInput label="Type">
              <select
                value={components.background?.type || 'none'}
                onChange={(e) => {
                  const newType = e.target.value as 'none' | 'image' | 'lottie';
                  handleChange('background', {
                      ...components.background,
                      type: newType,
                      url: ''
                  });
                }}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md shadow-sm focus:ring-brand-blue-500 focus:border-brand-blue-500"
              >
                <option value="none">None</option>
                <option value="image">Image</option>
                <option value="lottie">Lottie Animation</option>
              </select>
            </LabeledInput>
            
            {components.background?.type === 'image' && (
              <LabeledInput label="Upload Image">
                {components.background.url ? (
                  <div className="flex items-center justify-center gap-4 p-2 bg-slate-100 rounded-md">
                      <img src={components.background.url} alt="Background preview" className="w-24 h-16 object-cover rounded"/>
                      <button onClick={handleRemoveBackgroundImage} className="text-sm text-red-600 hover:underline">Remove</button>
                  </div>
                ) : (
                  <label className="w-full flex flex-col items-center px-4 py-6 bg-white text-brand-blue-600 rounded-lg shadow-sm tracking-wide border border-blue-200 cursor-pointer hover:bg-brand-blue-50 hover:text-brand-blue-700">
                    <svg className="w-8 h-8" fill="currentColor" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                        <path d="M16.88 9.1A4 4 0 0 1 16 17H5a5 5 0 0 1-1-9.9V7a3 3 0 0 1 4.52-2.59A4.98 4.98 0 0 1 17 8c0 .38-.04.74-.12 1.1zM11 11h3l-4 4-4-4h3v-3h2v3z" />
                    </svg>
                    <span className="mt-2 text-sm leading-normal">Select an image</span>
                    <input type='file' className="hidden" accept="image/*" onChange={handleBackgroundImageChange} />
                  </label>
                )}
              </LabeledInput>
            )}

            {components.background?.type === 'lottie' && (
              <LabeledInput label="Lottie Animation URL">
                  <TextInput
                    type="text"
                    placeholder="https://.../animation.json"
                    value={components.background?.url || ''}
                    onChange={(e) => handleNestedChange('background', 'url', e.target.value)}
                  />
              </LabeledInput>
            )}

            {(components.background?.type === 'image' || components.background?.type === 'lottie') && components.background.url && (
                <LabeledInput label={`Opacity (${Math.round((components.background?.opacity ?? 1) * 100)}%)`}>
                  <input
                      type="range"
                      min="0"
                      max="1"
                      step="0.05"
                      value={components.background?.opacity ?? 1}
                      onChange={(e) => handleNestedChange('background', 'opacity', parseFloat(e.target.value))}
                      className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-brand-blue-600"
                    />
                </LabeledInput>
            )}
        </Section>
      </div>
    </div>
  );
}