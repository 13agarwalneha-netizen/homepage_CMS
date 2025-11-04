
import React from 'react';
import type { Template, HighlightableField } from '../types';
import Tile from './Tile';

interface PreviewCanvasProps {
  template: Template;
  onFieldHighlight: (field: HighlightableField | null) => void;
}

export default function PreviewCanvas({ template, onFieldHighlight }: PreviewCanvasProps) {
  return (
    <div className="w-full flex justify-center p-8">
      <div className="scale-125">
        <Tile template={template} onFieldHighlight={onFieldHighlight} />
      </div>
    </div>
  );
}
