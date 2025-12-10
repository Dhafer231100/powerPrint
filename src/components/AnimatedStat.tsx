import { motion } from 'framer-motion';
import { useAnimatedCounter } from '../hooks/useAnimatedCounter';

interface AnimatedStatProps {
  endValue: number;
  suffix?: string;
  label: string;
  description: string;
  delay?: number;
}

export function AnimatedStat({ endValue, suffix = '', label, description, delay = 0 }: AnimatedStatProps) {
  const { ref, displayValue } = useAnimatedCounter({
    end: endValue,
    duration: 2000,
    startOnView: true,
    suffix: suffix
  });

  return (
    <motion.div
      ref={ref}
      className="text-center"
      initial={{ opacity: 0, y: 30, scale: 0.9 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ 
        duration: 0.6, 
        delay,
        type: "spring",
        stiffness: 100
      }}
      viewport={{ once: true }}
    >
      <motion.div 
        className="text-6xl font-bold mb-2 gradient-text"
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        transition={{ 
          duration: 0.8, 
          delay: delay + 0.2,
          type: "spring",
          stiffness: 200
        }}
        viewport={{ once: true }}
      >
        {displayValue}
      </motion.div>
      <div className="text-heading-sm font-semibold text-neutral-900 mb-1">
        {label}
      </div>
      <div className="text-body-base text-neutral-600">
        {description}
      </div>
    </motion.div>
  );
}
