import React, { useState, useEffect } from 'react';

interface ColorPickerProps {
  color: string;
  onChange: (color: string) => void;
  otherColor: string;
}

// Function to parse hex/rgb color
const parseColor = (color: string): [number, number, number] | null => {
  if (color.startsWith('#')) {
    const hex = color.substring(1);
    const bigint = parseInt(hex, 16);
    if (hex.length === 6) {
        return [(bigint >> 16) & 255, (bigint >> 8) & 255, bigint & 255];
    }
  }
  return null;
};

// Function to calculate relative luminance
const getLuminance = (rgb: [number, number, number]): number => {
  const [r, g, b] = rgb.map(c => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

// Function to calculate contrast ratio
const getContrastRatio = (color1: string, color2: string): number | null => {
  const rgb1 = parseColor(color1);
  const rgb2 = parseColor(color2);
  if (!rgb1 || !rgb2) return null;
  const lum1 = getLuminance(rgb1);
  const lum2 = getLuminance(rgb2);
  const lighter = Math.max(lum1, lum2);
  const darker = Math.min(lum1, lum2);
  return (lighter + 0.05) / (darker + 0.05);
};

const ContrastIndicator: React.FC<{ ratio: number | null }> = ({ ratio }) => {
  if (ratio === null) return null;

  const getStatus = () => {
    if (ratio >= 7) return { text: 'AAA', color: 'text-green-600', bg: 'bg-green-100', tip: 'Excellent contrast (WCAG AAA)' };
    if (ratio >= 4.5) return { text: 'AA', color: 'text-green-600', bg: 'bg-green-100', tip: 'Good contrast (WCAG AA)' };
    if (ratio >= 3) return { text: 'A', color: 'text-amber-600', bg: 'bg-amber-100', tip: 'Minimum contrast (WCAG AA Large Text)' };
    return { text: 'Fail', color: 'text-red-600', bg: 'bg-red-100', tip: 'Poor contrast' };
  };

  const status = getStatus();

  return (
    <div className="group relative">
        <span className={`px-2 py-0.5 text-xs font-semibold rounded-full ${status.bg} ${status.color}`}>
        {ratio.toFixed(2)} {status.text}
        </span>
        <span className="absolute bottom-full mb-2 w-max bg-slate-700 text-white text-xs rounded py-1 px-2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
            {status.tip}
        </span>
    </div>
  );
};

export default function ColorPicker({ color, onChange, otherColor }: ColorPickerProps) {
  const [hexValue, setHexValue] = useState(color);

  useEffect(() => {
    setHexValue(color);
  }, [color]);

  const handleHexChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newHex = e.target.value;
    setHexValue(newHex);
    if (/^#[0-9a-f]{6}$/i.test(newHex)) {
      onChange(newHex);
    }
  };
  
  const contrastRatio = getContrastRatio(color, otherColor);

  return (
    <div>
      <div className="flex items-center gap-2">
        <div className="relative w-8 h-8 rounded-md border border-slate-300 overflow-hidden">
            <input
              type="color"
              value={color}
              onChange={(e) => onChange(e.target.value)}
              className="absolute inset-0 w-full h-full cursor-pointer p-0 border-none"
            />
        </div>
        <input
          type="text"
          value={hexValue}
          onChange={handleHexChange}
          className="w-24 px-2 py-1 text-sm border border-slate-300 rounded-md shadow-sm focus:ring-brand-blue-500 focus:border-brand-blue-500 font-mono"
        />
        <ContrastIndicator ratio={contrastRatio} />
      </div>
    </div>
  );
}