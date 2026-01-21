import React from 'react';
import { Home, Coffee, Gift, User } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
export function BottomNav() {
  const location = useLocation();
  const navigate = useNavigate();
  const navItems = [
  {
    icon: Home,
    label: 'Home',
    path: '/home'
  },
  {
    icon: Coffee,
    label: 'Menu',
    path: '/menu'
  },
  {
    icon: Gift,
    label: 'Rewards',
    path: '/rewards'
  },
  {
    icon: User,
    label: 'Profile',
    path: '/profile'
  }];

  // Don't show on splash, auth, or language screens
  const hiddenRoutes = ['/', '/language', '/auth'];
  if (hiddenRoutes.includes(location.pathname)) return null;
  return (
    <div className="fixed bottom-0 left-0 right-0 p-4 z-50 pointer-events-none flex justify-center">
      <div className="bg-white/90 backdrop-blur-lg rounded-full shadow-soft p-2 pointer-events-auto max-w-md w-full flex justify-between items-center">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          const Icon = item.icon;
          return (
            <motion.button
              key={item.path}
              whileTap={{
                scale: 0.9
              }}
              onClick={() => navigate(item.path)}
              className={`relative p-4 rounded-full transition-colors duration-300 ${isActive ? 'text-softBrown' : 'text-gray-400'}`}>

              {isActive &&
              <motion.div
                layoutId="nav-pill"
                className="absolute inset-0 bg-latte-light rounded-full -z-10"
                transition={{
                  type: 'spring',
                  stiffness: 300,
                  damping: 30
                }} />

              }
              <Icon size={24} strokeWidth={isActive ? 2.5 : 2} />
            </motion.button>);

        })}
      </div>
    </div>);

}