import React from 'react';

interface PetalSpec {
  id: number;
  left: string;
  size: number;
  duration: string;
  delay: string;
  variant: 'a' | 'b';
  tint: string;
}

/**
 * Positioned strictly along the outer right margin on larger screens so petals
 * never drift across the hero name, navbar wordmark, or reading columns.
 */
const PETALS: PetalSpec[] = [
  { id: 1, left: '91%', size: 12, duration: '20s', delay: '0s', variant: 'a', tint: '#F4C9D6' },
  { id: 2, left: '94%', size: 10, duration: '24s', delay: '-7s', variant: 'b', tint: '#F9DFE6' },
  { id: 3, left: '96%', size: 13, duration: '22s', delay: '-13s', variant: 'a', tint: '#F2C1CF' },
  { id: 4, left: '89%', size: 9, duration: '26s', delay: '-4s', variant: 'b', tint: '#FCE9EE' },
  { id: 5, left: '93%', size: 11, duration: '21s', delay: '-16s', variant: 'a', tint: '#F7D7E0' }
];

export function CherryBlossomPetals() {
  return (
    <div
      aria-hidden="true"
      className="no-print pointer-events-none fixed inset-0 z-0 hidden overflow-hidden lg:block"
    >
      {PETALS.map((petal) => (
        <div
          key={petal.id}
          style={
            {
              left: petal.left,
              top: '-24px',
              width: `${petal.size}px`,
              height: `${petal.size * 1.25}px`,
              '--petal-duration': petal.duration,
              '--petal-delay': petal.delay
            } as React.CSSProperties
          }
          className={`absolute ${
            petal.variant === 'a' ? 'animate-petal-a' : 'animate-petal-b'
          }`}
        >
          <svg viewBox="0 0 20 26" fill="none" className="h-full w-full">
            <path
              d="M10,25 C3,19 1,10 5,3 C7.2,0.5 9,3.2 10,5.6 C11,3.2 12.8,0.5 15,3 C19,10 17,19 10,25 Z"
              fill={petal.tint}
              fillOpacity="0.72"
              stroke="#D595A7"
              strokeOpacity="0.4"
              strokeWidth="0.6"
            />
          </svg>
        </div>
      ))}
    </div>
  );
}
