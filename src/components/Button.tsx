import React from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';
interface ButtonProps extends HTMLMotionProps<'button'> {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost' | 'icon';
  fullWidth?: boolean;
  className?: string;
}
export function Button({
  children,
  variant = 'primary',
  fullWidth = false,
  className = '',
  ...props
}: ButtonProps) {
  const baseStyles =
  'relative overflow-hidden font-bold transition-all duration-300 flex items-center justify-center gap-2';
  const variants = {
    primary: 'bg-brown-gradient text-white shadow-soft hover:shadow-lg',
    secondary:
    'bg-white text-softBrown border-2 border-latte hover:bg-latte-light',
    ghost: 'bg-transparent text-softBrown hover:bg-latte-light/30',
    icon: 'p-3 bg-white text-softBrown shadow-soft hover:shadow-lg aspect-square rounded-full'
  };
  const widthStyles = fullWidth ? 'w-full' : '';
  const roundedStyles =
  variant === 'icon' ? 'rounded-full' : 'rounded-full px-8 py-4';
  return (
    <motion.button
      whileHover={{
        scale: 1.02
      }}
      whileTap={{
        scale: 0.95
      }}
      className={`${baseStyles} ${variants[variant]} ${widthStyles} ${roundedStyles} ${className}`}
      {...props}>

      {children}
    </motion.button>);

}