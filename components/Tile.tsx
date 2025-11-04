import React, { useEffect, useRef } from 'react';
import type { Template, HighlightableField } from '../types';
import { TILE_ICONS } from '../constants';

interface TileProps {
  template: Template;
  onFieldHighlight: (field: HighlightableField) => void;
}

declare global {
  interface Window {
    lottie: any;
  }
}

const getLuminance = (hex: string) => {
  hex = hex.replace(/#/, '');
  const r = parseInt(hex.substring(0, 2), 16);
  const g = parseInt(hex.substring(2, 4), 16);
  const b = parseInt(hex.substring(4, 6), 16);

  const a = [r, g, b].map(v => {
    v /= 255;
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  });

  return a[0] * 0.2126 + a[1] * 0.7152 + a[2] * 0.0722;
};


export default function Tile({ template, onFieldHighlight }: TileProps) {
  const { header, subHeader, icon, cta, tag, background } = template.components;
  
  const isCustomIcon = icon.startsWith('data:image');
  const IconComponent = !isCustomIcon ? TILE_ICONS[icon] : null;

  const lottieContainer = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let anim: any;
    if (background.type === 'lottie' && background.url && lottieContainer.current) {
      // Clear previous animation
      lottieContainer.current.innerHTML = '';
      anim = window.lottie.loadAnimation({
        container: lottieContainer.current,
        renderer: 'svg',
        loop: true,
        autoplay: true,
        path: background.url,
      });
    }
    return () => {
      if (anim) {
        anim.destroy();
      }
    };
  }, [background.type, background.url]);

  const tileBackgroundColor = '#ffffff';

  // Create a subtle gradient for the background
  const l = getLuminance(tileBackgroundColor);
  const gradientColor = l > 0.5 ? 'rgba(0,0,0,0.02)' : 'rgba(255,255,255,0.05)';
  const backgroundStyle = {
    backgroundColor: tileBackgroundColor,
    backgroundImage: `linear-gradient(145deg, ${tileBackgroundColor}, ${gradientColor})`,
  };
  
  const ctaBaseClasses = "w-full text-center text-sm font-semibold rounded-lg py-2.5 px-4 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-current truncate";
  const ctaPrimaryClasses = "bg-brand-blue-600 text-white hover:bg-brand-blue-700 focus:ring-brand-blue-500";

  return (
    <div
      style={backgroundStyle}
      className="w-80 min-h-[260px] rounded-2xl border border-black/5 shadow-lg p-5 flex flex-col items-start gap-3 cursor-pointer relative overflow-hidden"
    >
      {background?.type !== 'none' && background?.url && (
        <div 
          className="absolute inset-0 w-full h-full"
          style={{ opacity: background.opacity }}
          onClick={(e) => { e.stopPropagation(); onFieldHighlight('background'); }}
        >
          {background.type === 'image' && (
            <div 
              className="w-full h-full bg-cover bg-center"
              style={{ backgroundImage: `url(${background.url})` }}
            />
          )}
          {background.type === 'lottie' && (
            <div ref={lottieContainer} className="w-full h-full" />
          )}
        </div>
      )}

      {(isCustomIcon || IconComponent) && (
        <div 
          onClick={(e) => {e.stopPropagation(); onFieldHighlight('icon')}}
          className="relative z-10 p-2.5 bg-black/5 rounded-xl hover:bg-black/10 transition-colors"
          style={{ color: header.color }}
        >
          {isCustomIcon ? (
            <div
              className="w-7 h-7"
              style={{
                backgroundColor: 'currentColor',
                maskImage: `url(${icon})`,
                WebkitMaskImage: `url(${icon})`,
                maskSize: 'contain',
                WebkitMaskSize: 'contain',
                maskRepeat: 'no-repeat',
                WebkitMaskRepeat: 'no-repeat',
                maskPosition: 'center',
                WebkitMaskPosition: 'center',
              }}
            />
          ) : (
            IconComponent && <IconComponent className="w-7 h-7" />
          )}
        </div>
      )}

      <div className="w-full relative z-10">
        <h3 
          onClick={(e) => {e.stopPropagation(); onFieldHighlight('header')}}
          className="font-bold text-lg leading-tight hover:bg-black/5 p-1 -m-1 rounded-md transition-colors truncate"
          style={{ color: header.color }}
        >
          {header.text || 'Header Text'}
        </h3>
        <p 
          onClick={(e) => {e.stopPropagation(); onFieldHighlight('subHeader')}}
          className="text-sm mt-1 hover:bg-black/5 p-1 -m-1 rounded-md transition-colors truncate"
          style={{ color: subHeader.color, opacity: 0.8 }}
        >
          {subHeader.text || 'Subheader text goes here.'}
        </p>
      </div>
      
      <div className="relative z-10 w-full mt-auto pt-3 flex flex-col items-start gap-3">
        <button
          onClick={(e) => {e.stopPropagation(); onFieldHighlight('cta')}}
          className={`${ctaBaseClasses} ${ctaPrimaryClasses}`}
        >
          {cta.text || 'Call to Action'}
        </button>

        {tag.text && (
          <div 
            onClick={(e) => {e.stopPropagation(); onFieldHighlight('tag')}}
            className="text-xs font-medium px-2.5 py-1 rounded-full bg-slate-100 truncate"
            style={{ color: tag.color }}
          >
            {tag.text}
          </div>
        )}
      </div>
    </div>
  );
}