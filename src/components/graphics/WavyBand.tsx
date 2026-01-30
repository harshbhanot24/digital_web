import { forwardRef } from 'react';

interface WavyBandProps {
  className?: string;
  width?: number;
  height?: number;
  strokeWidth?: number;
  style?: React.CSSProperties;
}

export const WavyBand = forwardRef<SVGSVGElement, WavyBandProps>(
  ({ className = '', width = 400, height = 120, strokeWidth = 4, style }, ref) => {
    // Create a wavy path
    const points = [];
    const waves = 3;
    const amplitude = height * 0.35;
    const centerY = height / 2;

    for (let i = 0; i <= 100; i++) {
      const x = (i / 100) * width;
      const y = centerY + amplitude * Math.sin((i / 100) * waves * Math.PI * 2);
      points.push(`${x},${y}`);
    }

    const pathData = `M ${points.join(' L ')}`;

    return (
      <svg
        ref={ref}
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        className={`${className}`}
        style={style}
        fill="none"
      >
        <path d={pathData} stroke="#111111" strokeWidth={strokeWidth} fill="none" strokeLinecap="round" />
      </svg>
    );
  }
);

WavyBand.displayName = 'WavyBand';
