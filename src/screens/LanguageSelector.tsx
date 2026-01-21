import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Globe } from 'lucide-react';
export function LanguageSelector() {
  const navigate = useNavigate();
  const handleSelect = () => {
    navigate('/auth');
  };
  return (
    <div className="min-h-screen bg-cream flex flex-col items-center justify-center p-6 relative">
      <div className="max-w-md w-full space-y-8">
        <motion.div
          initial={{
            opacity: 0,
            y: -20
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          className="text-center">

          <div className="inline-block p-4 bg-latte-light rounded-full mb-6 text-softBrown">
            <Globe size={32} />
          </div>
          <h1 className="text-3xl font-bold text-softBrown mb-2">
            Choose Language
          </h1>
          <p className="text-softBrown/60">
            Select your preferred language to continue
          </p>
        </motion.div>

        <div className="space-y-4">
          <Card
            variant="glass"
            className="cursor-pointer border-2 border-transparent hover:border-peach transition-colors"
            onClick={handleSelect}>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <span className="text-4xl">🇺🇸</span>
                <div>
                  <h3 className="font-bold text-lg text-softBrown">English</h3>
                  <p className="text-sm text-softBrown/60">Hello, Welcome!</p>
                </div>
              </div>
              <div className="w-6 h-6 rounded-full border-2 border-latte flex items-center justify-center">
                <div className="w-3 h-3 rounded-full bg-softBrown opacity-0 hover:opacity-100 transition-opacity" />
              </div>
            </div>
          </Card>

          <Card
            variant="glass"
            className="cursor-pointer border-2 border-transparent hover:border-peach transition-colors font-arabic"
            onClick={handleSelect}>

            <div className="flex items-center justify-between flex-row-reverse">
              <div className="flex items-center gap-4 flex-row-reverse">
                <span className="text-4xl">🇸🇦</span>
                <div className="text-right">
                  <h3 className="font-bold text-lg text-softBrown">العربية</h3>
                  <p className="text-sm text-softBrown/60">مرحباً بك!</p>
                </div>
              </div>
              <div className="w-6 h-6 rounded-full border-2 border-latte flex items-center justify-center">
                <div className="w-3 h-3 rounded-full bg-softBrown opacity-0 hover:opacity-100 transition-opacity" />
              </div>
            </div>
          </Card>
        </div>

        <motion.div
          initial={{
            opacity: 0
          }}
          animate={{
            opacity: 1
          }}
          transition={{
            delay: 0.5
          }}>

          <Button fullWidth onClick={handleSelect}>
            Continue
          </Button>
        </motion.div>
      </div>
    </div>);

}