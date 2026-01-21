import React from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';
interface CardProps extends HTMLMotionProps<'div'> {
  children: ReactNode;
  variant?: 'default' | 'glass' | 'gradient';
  className?: string;
  noPadding?: boolean;
}
export function Card({
  children,
  variant = 'default',
  className = '',
  noPadding = false,
  ...props
}: CardProps) {
  const variants = {
    default: 'bg-white shadow-soft',
    glass: 'glass-panel shadow-sm',
    gradient: 'bg-latte-gradient shadow-soft'
  };
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 20
      }}
      animate={{
        opacity: 1,
        y: 0
      }}
      whileHover={{
        y: -5
      }}
      transition={{
        type: 'spring',
        stiffness: 300,
        damping: 20
      }}
      className={`rounded-3xl ${variants[variant]} ${noPadding ? '' : 'p-6'} ${className}`}
      {...props}>

      {children}
    </motion.div>);

}