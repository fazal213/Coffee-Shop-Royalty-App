import React from 'react';
import { motion } from 'framer-motion';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { ProgressCircle } from '../components/ProgressCircle';
import { Bell, QrCode, Plus, Coffee, Star } from 'lucide-react';
export function HomeScreen() {
  return (
    <div className="min-h-screen bg-cream pb-24">
      {/* Header */}
      <header className="p-6 flex justify-between items-center bg-white/50 backdrop-blur-sm sticky top-0 z-20">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-latte-gradient p-0.5">
            <img
              src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80"
              alt="Profile"
              className="w-full h-full rounded-full object-cover border-2 border-white" />

          </div>
          <div>
            <p className="text-xs text-softBrown/60 font-bold uppercase tracking-wider">
              Good Morning
            </p>
            <h2 className="text-xl font-bold text-softBrown">Sarah Anderson</h2>
          </div>
        </div>
        <Button variant="icon" className="w-10 h-10">
          <Bell size={20} />
        </Button>
      </header>

      <main className="p-6 space-y-8 max-w-md mx-auto">
        {/* Loyalty Card */}
        <motion.div
          initial={{
            scale: 0.9,
            opacity: 0
          }}
          animate={{
            scale: 1,
            opacity: 1
          }}
          transition={{
            type: 'spring',
            stiffness: 200
          }}>

          <div className="relative overflow-hidden rounded-3xl bg-brown-gradient text-white shadow-xl shadow-softBrown/30 p-6 h-56 flex flex-col justify-between">
            {/* Background decoration */}
            <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl" />
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-black/10 rounded-full translate-y-1/2 -translate-x-1/2 blur-xl" />

            <div className="flex justify-between items-start relative z-10">
              <div>
                <p className="text-white/80 text-sm font-medium mb-1">
                  Total Points
                </p>
                <h3 className="text-4xl font-bold">2,450</h3>
              </div>
              <div className="bg-white/20 backdrop-blur-md p-2 rounded-xl">
                <QrCode size={32} />
              </div>
            </div>

            <div className="relative z-10">
              <div className="flex justify-between text-sm mb-2 text-white/90">
                <span>Gold Member</span>
                <span>450 pts to Platinum</span>
              </div>
              <div className="h-2 bg-black/20 rounded-full overflow-hidden">
                <motion.div
                  initial={{
                    width: 0
                  }}
                  animate={{
                    width: '75%'
                  }}
                  transition={{
                    duration: 1,
                    delay: 0.5
                  }}
                  className="h-full bg-white rounded-full" />

              </div>
            </div>
          </div>
        </motion.div>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-4">
          <Card
            variant="glass"
            className="flex flex-col items-center justify-center gap-3 py-8"
            whileHover={{
              scale: 1.02
            }}>

            <div className="w-12 h-12 rounded-full bg-peach/30 flex items-center justify-center text-softBrown">
              <Plus size={24} />
            </div>
            <span className="font-bold text-softBrown">Top Up</span>
          </Card>
          <Card
            variant="glass"
            className="flex flex-col items-center justify-center gap-3 py-8"
            whileHover={{
              scale: 1.02
            }}>

            <div className="w-12 h-12 rounded-full bg-latte-dark/30 flex items-center justify-center text-softBrown">
              <Coffee size={24} />
            </div>
            <span className="font-bold text-softBrown">Order Now</span>
          </Card>
        </div>

        {/* Recent Activity / Rewards Teaser */}
        <div>
          <div className="flex justify-between items-end mb-4">
            <h3 className="text-xl font-bold text-softBrown">Active Rewards</h3>
            <button className="text-sm text-softBrown/60 font-bold hover:text-softBrown">
              View All
            </button>
          </div>

          <div className="flex gap-4 overflow-x-auto pb-4 -mx-6 px-6 scrollbar-hide">
            {[1, 2, 3].map((i) =>
            <Card
              key={i}
              className="min-w-[200px] flex-shrink-0 relative overflow-hidden group">

                <div className="absolute -right-4 -top-4 w-20 h-20 bg-latte-light rounded-full opacity-50 group-hover:scale-150 transition-transform duration-500" />
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <ProgressCircle
                    size={50}
                    progress={i * 30}
                    strokeWidth={4}
                    color="#A67C6D">

                      <Coffee size={20} className="text-softBrown" />
                    </ProgressCircle>
                  </div>
                  <div>
                    <p className="font-bold text-softBrown">Free Coffee</p>
                    <p className="text-xs text-softBrown/60">
                      {i * 3}/10 Stamps
                    </p>
                  </div>
                </div>
              </Card>
            )}
          </div>
        </div>

        {/* Special Offer */}
        <Card variant="gradient" className="relative overflow-hidden">
          <div className="relative z-10 flex items-center gap-4">
            <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-sm text-orange-400">
              <Star fill="currentColor" size={32} />
            </div>
            <div>
              <h4 className="font-bold text-softBrown text-lg">
                Double Points Day!
              </h4>
              <p className="text-softBrown/70 text-sm">
                Get 2x points on all latte orders today.
              </p>
            </div>
          </div>
        </Card>
      </main>
    </div>);

}