import { forwardRef } from 'react';

interface CircleProps {
  className?: string;
  size?: number;
  strokeWidth?: number;
  style?: React.CSSProperties;
}

export const Circle = forwardRef<SVGSVGElement, CircleProps>(
  ({ className = '', size = 200, strokeWidth = 3, style }, ref) => {
    const center = size / 2;
    const radius = (size - strokeWidth) / 2;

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
        <circle
          cx={center}
          cy={center}
          r={radius}
          stroke="#111111"
          strokeWidth={strokeWidth}
          fill="none"
        />
      </svg>
    );
  }
);

Circle.displayName = 'Circle';
