import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Coffee } from 'lucide-react';
export function SplashScreen() {
  const navigate = useNavigate();
  useEffect(() => {
    const timer = setTimeout(() => {
      navigate('/language');
    }, 3000);
    return () => clearTimeout(timer);
  }, [navigate]);
  return (
    <div className="min-h-screen bg-latte-gradient flex flex-col items-center justify-center relative overflow-hidden">
      {/* Decorative circles */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          rotate: [0, 90, 0]
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: 'linear'
        }}
        className="absolute -top-20 -right-20 w-64 h-64 bg-white/20 rounded-full blur-3xl" />

      <motion.div
        animate={{
          scale: [1, 1.5, 1],
          rotate: [0, -45, 0]
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: 'linear'
        }}
        className="absolute -bottom-20 -left-20 w-80 h-80 bg-peach/30 rounded-full blur-3xl" />


      <motion.div
        initial={{
          scale: 0
        }}
        animate={{
          scale: 1
        }}
        transition={{
          type: 'spring',
          stiffness: 260,
          damping: 20
        }}
        className="bg-white p-8 rounded-full shadow-soft mb-8 relative z-10">

        <motion.div
          animate={{
            y: [-10, 0, -10]
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut'
          }}>

          <Coffee size={64} className="text-softBrown" />
        </motion.div>
      </motion.div>

      <motion.div
        initial={{
          opacity: 0,
          y: 20
        }}
        animate={{
          opacity: 1,
          y: 0
        }}
        transition={{
          delay: 0.5
        }}
        className="text-center z-10">

        <h1 className="text-4xl font-bold text-softBrown mb-2">Bean & Brew</h1>
        <p className="text-softBrown/70 font-medium tracking-wide">
          Your daily dose of happiness
        </p>
      </motion.div>
    </div>);

}