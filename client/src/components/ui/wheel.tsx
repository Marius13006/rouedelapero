import { motion } from "framer-motion";

interface WheelProps {
  rotation: number;
  isSpinning: boolean;
  items: string[];
}

export function Wheel({ rotation, isSpinning, items }: WheelProps) {
  return (
    <div data-testid="wheel-container" className="relative w-full max-w-md mx-auto">
      <motion.div
        data-testid="wheel"
        animate={{ rotate: rotation }}
        transition={{
          duration: isSpinning ? 3 : 0,
          ease: "easeOut"
        }}
        className="relative aspect-square"
      >
        {/* Wheel content */}
      </motion.div>
      {!isSpinning && rotation !== 0 && (
        <div data-testid="result" className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          {items[Math.floor((rotation % 360) / (360 / items.length))]}
        </div>
      )}
    </div>
  );
}