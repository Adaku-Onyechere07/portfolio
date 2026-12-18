import type { JSX } from 'react';
import { motion } from 'framer-motion';

const TOTAL_POINTS = 60;

interface FlightPath {
  x: string[];
  y: string[];
}

const buildPath = (
  freqA: number,
  freqB: number,
  phase: number,
  ampX: number,
  ampY: number,
  offsetX: number,
  offsetY: number
): FlightPath => {
  const x: string[] = [];
  const y: string[] = [];

  for (let i = 0; i <= TOTAL_POINTS; i += 1) {
    const t = (i / TOTAL_POINTS) * Math.PI * 2 + phase;
    x.push(`${offsetX + ampX * Math.sin(t) + ampX * 0.4 * Math.sin(t * freqA)}vw`);
    y.push(`${offsetY + ampY * Math.cos(t * freqB) + ampY * 0.4 * Math.sin(t * (freqB + 1))}vh`);
  }

  return { x, y };
};

const PETAL_ANGLES = [0, 72, 144, 216, 288];

interface FlowerProps {
  path: FlightPath;
  duration: number;
  size: number;
}

const Flower = ({ path, duration, size }: FlowerProps): JSX.Element => {
  return (
    <motion.div
      className="pointer-events-none fixed left-0 top-0 z-[9999] select-none"
      animate={{ x: path.x, y: path.y }}
      transition={{ duration, repeat: Infinity, ease: 'linear' }}
    >
      <svg viewBox="0 0 24 24" style={{ width: size, height: size }}>
        {PETAL_ANGLES.map((angle) => (
          <ellipse
            key={angle}
            cx="12"
            cy="6.2"
            rx="2.6"
            ry="4.8"
            fill="none"
            stroke="#ff004f"
            strokeWidth="1.4"
            transform={`rotate(${angle} 12 12)`}
          />
        ))}
        <circle cx="12" cy="12" r="1.8" fill="#ff004f" />
      </svg>
    </motion.div>
  );
};

// Distinct frequencies, phase, region, and duration per flower — so their
// motion never syncs up or crosses into each other's space repeatedly.
const flowerAPath = buildPath(2.3, 1.3, 0, 30, 24, 35, 40);
const flowerBPath = buildPath(1.7, 2.1, Math.PI, 26, 22, 65, 55);

const BuzzingBee = (): JSX.Element => {
  return (
    <>
      <Flower path={flowerAPath} duration={46} size={36} />
      <Flower path={flowerBPath} duration={58} size={30} />
    </>
  );
};

export default BuzzingBee;