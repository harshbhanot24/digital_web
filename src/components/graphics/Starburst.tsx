import { forwardRef } from 'react';

interface StarburstProps {
  className?: string;
  size?: number;
  strokeWidth?: number;
  points?: number;
  style?: React.CSSProperties;
}

export const Starburst = forwardRef<SVGSVGElement, StarburstProps>(
  ({ className = '', size = 200, strokeWidth = 3, points = 16, style }, ref) => {
    const center = size / 2;
    const outerRadius = (size - strokeWidth) / 2;
    const innerRadius = outerRadius * 0.4;

    let pathData = '';
    for (let i = 0; i < points * 2; i++) {
      const angle = (i * Math.PI) / points - Math.PI / 2;
      const radius = i % 2 === 0 ? outerRadius : innerRadius;
      const x = center + radius * Math.cos(angle);
      const y = center + radius * Math.sin(angle);
      pathData += (i === 0 ? 'M' : 'L') + `${x},${y}`;
    }
    pathData += 'Z';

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
        <path d={pathData} stroke="#111111" strokeWidth={strokeWidth} fill="none" />
      </svg>
    );
  }
);

Starburst.displayName = 'Starburst';
