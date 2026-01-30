import { forwardRef } from 'react';

interface ArcProps {
  className?: string;
  size?: number;
  strokeWidth?: number;
  style?: React.CSSProperties;
}

export const Arc = forwardRef<SVGSVGElement, ArcProps>(
  ({ className = '', size = 200, strokeWidth = 4, style }, ref) => {
    const center = size / 2;
    const radius = (size - strokeWidth) / 2;

    // Create a 270 degree arc
    const startAngle = -Math.PI / 4;
    const endAngle = startAngle + (3 * Math.PI) / 2;

    const startX = center + radius * Math.cos(startAngle);
    const startY = center + radius * Math.sin(startAngle);
    const endX = center + radius * Math.cos(endAngle);
    const endY = center + radius * Math.sin(endAngle);

    const largeArcFlag = 1;

    const pathData = `M ${startX} ${startY} A ${radius} ${radius} 0 ${largeArcFlag} 1 ${endX} ${endY}`;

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
        <path d={pathData} stroke="#111111" strokeWidth={strokeWidth} fill="none" strokeLinecap="round" />
      </svg>
    );
  }
);

Arc.displayName = 'Arc';
