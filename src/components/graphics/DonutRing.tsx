import { forwardRef } from 'react';

interface DonutRingProps {
  className?: string;
  size?: number;
  strokeWidth?: number;
  style?: React.CSSProperties;
}

export const DonutRing = forwardRef<SVGSVGElement, DonutRingProps>(
  ({ className = '', size = 200, strokeWidth = 3, style }, ref) => {
    const center = size / 2;
    const outerRadius = (size - strokeWidth) / 2;
    const innerRadius = outerRadius * 0.6;

    return (
      <svg
        ref={ref}
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className={`${className}`}
        style={style}
        fill="none"
      >
        {/* Outer circle */}
        <circle
          cx={center}
          cy={center}
          r={outerRadius}
          stroke="#111111"
          strokeWidth={strokeWidth}
          fill="none"
        />
        {/* Inner circle (cutout) */}
        <circle
          cx={center}
          cy={center}
          r={innerRadius}
          stroke="#111111"
          strokeWidth={strokeWidth}
          fill="none"
        />
      </svg>
    );
  }
);

DonutRing.displayName = 'DonutRing';
