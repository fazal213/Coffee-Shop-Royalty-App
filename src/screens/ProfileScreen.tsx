import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Card } from '../components/Card';
import { Toggle } from '../components/Toggle';
import {
  User,
  CreditCard,
  Bell,
  Moon,
  HelpCircle,
  LogOut,
  ChevronRight } from
'lucide-react';
export function ProfileScreen() {
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const menuItems = [
  {
    icon: User,
    label: 'Personal Information',
    type: 'link'
  },
  {
    icon: CreditCard,
    label: 'Payment Methods',
    type: 'link'
  },
  {
    icon: Bell,
    label: 'Notifications',
    type: 'toggle',
    value: notifications,
    setValue: setNotifications
  },
  {
    icon: Moon,
    label: 'Dark Mode',
    type: 'toggle',
    value: darkMode,
    setValue: setDarkMode
  },
  {
    icon: HelpCircle,
    label: 'Help & Support',
    type: 'link'
  }];

  return (
    <div className="min-h-screen bg-cream pb-24">
      {/* Header */}
      <div className="bg-latte-gradient pt-12 pb-24 px-6 rounded-b-5xl shadow-soft relative overflow-hidden">
        <motion.div
          animate={{
            rotate: 360
          }}
          transition={{
            duration: 50,
            repeat: Infinity,
            ease: 'linear'
          }}
          className="absolute -top-20 -right-20 w-64 h-64 bg-white/20 rounded-full blur-3xl" />


        <div className="relative z-10 flex flex-col items-center text-center">
          <div className="w-24 h-24 rounded-full p-1 bg-white/30 backdrop-blur-md mb-4 relative">
            <img
              src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80"
              alt="Profile"
              className="w-full h-full rounded-full object-cover" />

            <div className="absolute bottom-0 right-0 w-8 h-8 bg-white rounded-full flex items-center justify-center text-softBrown shadow-sm">
              <span className="text-xs">✏️</span>
            </div>
          </div>
          <h2 className="text-2xl font-bold text-softBrown">Sarah Anderson</h2>
          <p className="text-softBrown/70">+1 (555) 012-3456</p>
        </div>
      </div>

      <div className="px-6 -mt-12 relative z-20 max-w-md mx-auto space-y-6">
        <Card className="space-y-1">
          {menuItems.map((item, index) =>
          <div key={item.label}>
              <div className="flex items-center justify-between py-3">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-latte-light/50 flex items-center justify-center text-softBrown">
                    <item.icon size={20} />
                  </div>
                  <span className="font-bold text-softBrown">{item.label}</span>
                </div>

                {item.type === 'toggle' ?
              <Toggle
                isOn={!!item.value}
                onToggle={() => item.setValue && item.setValue(!item.value)} /> :


              <ChevronRight size={20} className="text-softBrown/40" />
              }
              </div>
              {index < menuItems.length - 1 &&
            <div className="h-px bg-latte-light w-full" />
            }
            </div>
          )}
        </Card>

        <motion.button
          whileTap={{
            scale: 0.98
          }}
          className="w-full py-4 rounded-3xl bg-white text-red-400 font-bold shadow-soft flex items-center justify-center gap-2 hover:bg-red-50 transition-colors">

          <LogOut size={20} />
          <span>Log Out</span>
        </motion.button>

        <p className="text-center text-xs text-softBrown/40 pb-4">
          Version 2.4.0 • Build 1542
        </p>
      </div>
    </div>);

}