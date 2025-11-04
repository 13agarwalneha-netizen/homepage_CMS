import React from 'react';

export interface Product {
  id: string;
  name: string;
  // FIX: Changed JSX.Element to React.ReactElement to resolve type error.
  icon: (props: React.SVGProps<SVGSVGElement>) => React.ReactElement;
  states: LifecycleState[];
}

export interface LifecycleState {
  id: string;
  name: string;
}

export interface Template {
  product: string;
  stateId: string;
  stateName: string;
  components: TemplateComponents;
}

export interface TemplateComponents {
  header: {
    text: string;
    color: string;
  };
  subHeader: {
    text: string;
    color: string;
  };
  icon: string;
  cta: {
    text: string;
    link: string;
  };
  tag: {
    text: string;
    color: string;
  };
  background: {
    type: 'none' | 'image' | 'lottie';
    url: string;
    opacity: number;
  };
}

export type HighlightableField = 'header' | 'subHeader' | 'icon' | 'cta' | 'tag' | 'background';