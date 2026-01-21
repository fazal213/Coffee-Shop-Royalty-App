import React from 'react';
import { motion } from 'framer-motion';
import { Card } from '../components/Card';
import { ProgressCircle } from '../components/ProgressCircle';
import { Gift, Lock, ChevronRight } from 'lucide-react';
export function RewardsScreen() {
  return (
    <div className="min-h-screen bg-cream pb-24 p-6">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-softBrown mb-2">My Rewards</h1>
        <p className="text-softBrown/60">
          You're close to your next free coffee!
        </p>
      </header>

      <div className="max-w-md mx-auto space-y-8">
        {/* Main Progress */}
        <div className="flex flex-col items-center justify-center py-8">
          <div className="relative">
            <ProgressCircle
              size={200}
              progress={75}
              strokeWidth={12}
              color="#A67C6D"
              trackColor="#E8D5C4">

              <div className="text-center">
                <span className="text-5xl font-bold text-softBrown block">
                  750
                </span>
                <span className="text-sm text-softBrown/60 uppercase tracking-widest font-bold">
                  Points
                </span>
              </div>
            </ProgressCircle>
            <motion.div
              animate={{
                rotate: 360
              }}
              transition={{
                duration: 20,
                repeat: Infinity,
                ease: 'linear'
              }}
              className="absolute inset-0 border-2 border-dashed border-softBrown/20 rounded-full -m-4" />

          </div>
          <p className="mt-6 text-center text-softBrown font-medium">
            250 more points to reach{' '}
            <span className="text-orange-400 font-bold">Platinum</span>
          </p>
        </div>

        {/* Available Rewards */}
        <div>
          <h3 className="text-lg font-bold text-softBrown mb-4">
            Available to Redeem
          </h3>
          <div className="space-y-4">
            <Card
              className="flex items-center gap-4 group cursor-pointer"
              whileHover={{
                x: 5
              }}>

              <div className="w-16 h-16 rounded-2xl bg-latte-light flex items-center justify-center text-3xl">
                🍪
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-softBrown">Free Cookie</h4>
                <p className="text-sm text-softBrown/60">200 Points</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-peach/50 flex items-center justify-center text-softBrown group-hover:bg-peach transition-colors">
                <Gift size={20} />
              </div>
            </Card>

            <Card
              className="flex items-center gap-4 group cursor-pointer"
              whileHover={{
                x: 5
              }}>

              <div className="w-16 h-16 rounded-2xl bg-latte-light flex items-center justify-center text-3xl">
                ☕
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-softBrown">Any Medium Coffee</h4>
                <p className="text-sm text-softBrown/60">500 Points</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-peach/50 flex items-center justify-center text-softBrown group-hover:bg-peach transition-colors">
                <Gift size={20} />
              </div>
            </Card>
          </div>
        </div>

        {/* Locked Rewards */}
        <div>
          <h3 className="text-lg font-bold text-softBrown mb-4 opacity-60">
            Locked Rewards
          </h3>
          <div className="space-y-4">
            <Card className="flex items-center gap-4 opacity-60 grayscale">
              <div className="w-16 h-16 rounded-2xl bg-gray-100 flex items-center justify-center text-3xl">
                🛍️
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-softBrown">Merch Discount</h4>
                <p className="text-sm text-softBrown/60">1000 Points</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-400">
                <Lock size={20} />
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>);

}