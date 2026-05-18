import { motion } from 'framer-motion';

const LEAVES = [
  { top: '6%', left: '4%', size: 48, delay: 0 },
  { top: '14%', right: '8%', size: 64, delay: 1.2 },
  { top: '60%', left: '6%', size: 56, delay: 0.6 },
  { top: '78%', right: '5%', size: 40, delay: 1.8 },
];

function Leaf({ size = 48 }) {
  return (
    <svg viewBox="0 0 64 64" width={size} height={size} aria-hidden>
      <defs>
        <linearGradient id="lf" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#A8E0BD" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#2F855A" stopOpacity="0.65" />
        </linearGradient>
      </defs>
      <path
        d="M32 4 C 14 16, 8 38, 18 54 C 36 52, 56 36, 56 12 C 46 10, 38 8, 32 4 Z"
        fill="url(#lf)"
      />
      <path
        d="M22 48 C 28 38, 38 28, 50 18"
        stroke="rgba(255,255,255,0.7)"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}

export default function FloatingLeaves() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {LEAVES.map((l, i) => (
        <motion.div
          key={i}
          className="absolute opacity-70"
          style={{ top: l.top, left: l.left, right: l.right }}
          animate={{ y: [0, -18, 0], rotate: [0, 6, -3, 0] }}
          transition={{ duration: 7 + i, repeat: Infinity, ease: 'easeInOut', delay: l.delay }}
        >
          <Leaf size={l.size} />
        </motion.div>
      ))}
    </div>
  );
}
