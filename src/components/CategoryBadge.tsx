import React from 'react';
import { motion } from 'framer-motion';
interface CategoryBadgeProps {
  label: string;
  isActive?: boolean;
  onClick?: () => void;
  icon?: React.ReactNode;
}
export function CategoryBadge({
  label,
  isActive = false,
  onClick,
  icon
}: CategoryBadgeProps) {
  return (
    <motion.button
      whileTap={{
        scale: 0.95
      }}
      onClick={onClick}
      className={`
        flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold whitespace-nowrap transition-all duration-300
        ${isActive ? 'bg-brown-gradient text-white shadow-lg shadow-softBrown/30' : 'bg-white text-softBrown shadow-sm hover:bg-latte-light'}
      `}>

      {icon && <span className="text-lg">{icon}</span>}
      {label}
    </motion.button>);

}