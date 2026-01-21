import React from 'react';
import { motion } from 'framer-motion';
interface ToggleProps {
  isOn: boolean;
  onToggle: () => void;
}
export function Toggle({ isOn, onToggle }: ToggleProps) {
  return (
    <div
      className={`w-14 h-8 flex items-center rounded-full p-1 cursor-pointer transition-colors duration-300 ${isOn ? 'bg-softBrown' : 'bg-latte'}`}
      onClick={onToggle}>

      <motion.div
        layout
        transition={{
          type: 'spring',
          stiffness: 700,
          damping: 30
        }}
        className="bg-white w-6 h-6 rounded-full shadow-md"
        animate={{
          x: isOn ? 24 : 0
        }} />

    </div>);

}