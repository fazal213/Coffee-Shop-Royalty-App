import React, { forwardRef } from 'react';
import { motion } from 'framer-motion';
interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  icon?: React.ReactNode;
}
export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, icon, className = '', ...props }, ref) => {
    return (
      <div className="w-full space-y-2">
        {label &&
        <label className="block text-sm font-bold text-softBrown ml-4">
            {label}
          </label>
        }
        <div className="relative">
          <motion.input
            ref={ref}
            whileFocus={{
              scale: 1.01
            }}
            className={`w-full bg-white border-2 border-transparent focus:border-peach focus:ring-4 focus:ring-peach/20 outline-none text-softBrown placeholder-softBrown/40 rounded-full py-4 px-6 shadow-inner-soft transition-all duration-300 ${icon ? 'pl-12' : ''} ${className}`}
            {...props} />

          {icon &&
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-softBrown/50">
              {icon}
            </div>
          }
        </div>
        {error &&
        <motion.p
          initial={{
            opacity: 0,
            y: -10
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          className="text-red-400 text-xs ml-4">

            {error}
          </motion.p>
        }
      </div>);

  }
);
Input.displayName = 'Input';