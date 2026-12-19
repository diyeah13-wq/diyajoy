import React from 'react';

interface BlossomProps {
  cx: number;
  cy: number;
  scale?: number;
  rotation?: number;
  tint?: 'blush' | 'ivory' | 'rose';
}

function SakuraFlower({
  cx,
  cy,
  scale = 1,
  rotation = 0,
  tint = 'blush'
}: BlossomProps) {
  const fills = {
    blush: { outer: '#F7D7E0', inner: '#FCEFF3', vein: '#D999AB' },
    ivory: { outer: '#FBF3F5', inner: '#FFFDFC', vein: '#DFB2BF' },
    rose: { outer: '#F2C5D3', inner: '#FAE6EC', vein: '#C77E93' }
  }[tint];

  const petals = [0, 72, 144, 216, 288];

  return (
    <g transform={`translate(${cx}, ${cy}) rotate(${rotation}) scale(${scale})`}>
      {petals.map((angle) => (
        <g key={angle} transform={`rotate(${angle})`}>
          <path
            d="M0,0 C-5,-7 -9,-16 -5,-22 C-2.5,-25 -0.8,-22 0,-19.5 C0.8,-22 2.5,-25 5,-22 C9,-16 5,-7 0,0 Z"
            fill={fills.outer}
            stroke={fills.vein}
            strokeWidth="0.6"
          />
          <path
            d="M0,-2 C-2.8,-7.5 -4,-13 -2,-17.5 C-0.8,-15 0,-12 0,-9 C0,-12 0.8,-15 2,-17.5 C4,-13 2.8,-7.5 0,-2 Z"
            fill={fills.inner}
            opacity="0.72"
          />
          <path
            d="M0,-3 L0,-14"
            stroke={fills.vein}
            strokeWidth="0.45"
            opacity="0.55"
          />
        </g>
      ))}
      <circle cx="0" cy="0" r="3.4" fill="#B66E83" opacity="0.82" />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => {
        const rad = (a * Math.PI) / 180;
        const x2 = Math.cos(rad) * 6.8;
        const y2 = Math.sin(rad) * 6.8;
        return (
          <g key={a}>
            <line
              x1="0"
              y1="0"
              x2={x2}
              y2={y2}
              stroke="#8F4C61"
              strokeWidth="0.55"
            />
            <circle cx={x2} cy={y2} r="0.9" fill="#E8C698" />
          </g>
        );
      })}
    </g>
  );
}

function SakuraBud({
  cx,
  cy,
  rotation = 0,
  scale = 1
}: {
  cx: number;
  cy: number;
  rotation?: number;
  scale?: number;
}) {
  return (
    <g transform={`translate(${cx}, ${cy}) rotate(${rotation}) scale(${scale})`}>
      <path
        d="M0,0 C-4,-6 -4.5,-13 0,-17 C4.5,-13 4,-6 0,0 Z"
        fill="#F2C3D1"
        stroke="#C58195"
        strokeWidth="0.6"
      />
      <path
        d="M-2.8,-2 C-2.5,1 2.5,1 2.8,-2 C1.5,-4.5 -1.5,-4.5 -2.8,-2 Z"
        fill="#6A3E4E"
      />
    </g>
  );
}

export function CherryBlossomBranchTop({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 280 220"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Main botanical branch */}
      <path
        d="M276,22 C230,44 190,62 146,72 C108,81 74,80 34,94"
        stroke="#573141"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M196,55 C174,34 152,22 126,18"
        stroke="#573141"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M150,71 C132,96 112,118 88,136"
        stroke="#573141"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M224,42 C214,68 208,92 214,116"
        stroke="#573141"
        strokeWidth="1.2"
        strokeLinecap="round"
      />

      {/* Leaves / buds */}
      <SakuraBud cx={32} cy={95} rotation={-110} scale={0.85} />
      <SakuraBud cx={124} cy={18} rotation={-75} scale={0.78} />
      <SakuraBud cx={86} cy={138} rotation={-142} scale={0.82} />
      <SakuraBud cx={215} cy={118} rotation={172} scale={0.75} />

      {/* Layered blossoms */}
      <SakuraFlower cx={228} cy={45} scale={0.96} rotation={14} tint="blush" />
      <SakuraFlower cx={172} cy={38} scale={0.78} rotation={-18} tint="ivory" />
      <SakuraFlower cx={148} cy={72} scale={1.06} rotation={26} tint="rose" />
      <SakuraFlower cx={102} cy={84} scale={0.84} rotation={-8} tint="blush" />
      <SakuraFlower cx={124} cy={108} scale={0.68} rotation={38} tint="ivory" />
      <SakuraFlower cx={210} cy={84} scale={0.72} rotation={-32} tint="blush" />
    </svg>
  );
}

export function CherryBlossomBranchBottom({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 260 190"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M4,166 C48,144 92,126 138,118 C176,112 204,104 236,88"
        stroke="#573141"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M74,132 C94,106 112,86 134,68"
        stroke="#573141"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M144,117 C164,132 182,146 202,162"
        stroke="#573141"
        strokeWidth="1.2"
        strokeLinecap="round"
      />

      <SakuraBud cx={239} cy={86} rotation={62} scale={0.82} />
      <SakuraBud cx={136} cy={66} rotation={38} scale={0.75} />
      <SakuraBud cx={204} cy={164} rotation={125} scale={0.75} />

      <SakuraFlower cx={54} cy={142} scale={0.98} rotation={-18} tint="rose" />
      <SakuraFlower cx={102} cy={124} scale={0.82} rotation={22} tint="ivory" />
      <SakuraFlower cx={104} cy={92} scale={0.72} rotation={-35} tint="blush" />
      <SakuraFlower cx={166} cy={112} scale={0.9} rotation={12} tint="blush" />
      <SakuraFlower cx={196} cy={98} scale={0.68} rotation={44} tint="ivory" />
    </svg>
  );
}

export function CherryBlossomSprig({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 180 72"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M8,52 C44,44 82,34 126,28 C144,26 158,20 172,14"
        stroke="#5D3546"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M68,38 C82,26 96,18 112,12"
        stroke="#5D3546"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <SakuraBud cx={173} cy={13} rotation={68} scale={0.62} />
      <SakuraBud cx={114} cy={11} rotation={56} scale={0.55} />
      <SakuraFlower cx={48} cy={42} scale={0.68} rotation={12} tint="blush" />
      <SakuraFlower cx={96} cy={31} scale={0.76} rotation={-14} tint="rose" />
      <SakuraFlower cx={142} cy={24} scale={0.58} rotation={28} tint="ivory" />
    </svg>
  );
}
