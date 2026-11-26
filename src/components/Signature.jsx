import { useId } from 'react';

// A handwritten signature that can be "written" by animating the stroke
// of the mask path (.sig__pen) and the flourish (.sig__swoosh) from
// strokeDashoffset 1 -> 0. Both paths use pathLength=1.
// Replace the <text> with your real signature as an SVG <path> later:
// keep the same mask and it will still write itself on.
export default function Signature({ className = '', label = 'Shreyas M signature', color = 'currentColor' }) {
  const id = useId().replace(/:/g, '');
  // zig-zag pen path sweeping left to right, wide enough to cover the letters
  const sweeps = [];
  for (let x = 30; x <= 880; x += 34) sweeps.push(`L ${x} ${sweeps.length % 2 ? 40 : 270}`);
  const pen = `M 20 270 ${sweeps.join(' ')}`;

  return (
    <svg className={`sig ${className}`} viewBox="0 0 900 300" role="img" aria-label={label}>
      <defs>
        <mask id={`m${id}`} maskUnits="userSpaceOnUse">
          <path className="sig__pen" d={pen} pathLength="1" fill="none" stroke="#fff" strokeWidth="78" strokeLinecap="round" strokeLinejoin="round" />
        </mask>
      </defs>
      <text
        x="450" y="205" textAnchor="middle" mask={`url(#m${id})`}
        fontFamily="'Mrs Saint Delafield', cursive" fontSize="230" fill={color}
      >
        Shreyas
      </text>
      <path
        className="sig__swoosh" pathLength="1"
        d="M 150 262 C 330 236, 560 280, 820 212"
        fill="none" stroke={color} strokeWidth="5" strokeLinecap="round"
      />
    </svg>
  );
}
