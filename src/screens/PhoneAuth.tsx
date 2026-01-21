import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { Smartphone, ArrowRight } from 'lucide-react';
export function PhoneAuth() {
  const navigate = useNavigate();
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/home');
  };
  return (
    <div className="min-h-screen bg-cream flex flex-col p-6">
      <div className="flex-1 flex flex-col justify-center max-w-md mx-auto w-full">
        <motion.div
          initial={{
            opacity: 0,
            y: 20
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          className="mb-10">

          <h1 className="text-4xl font-bold text-softBrown mb-3">
            Welcome Back!
          </h1>
          <p className="text-softBrown/60 text-lg">
            Enter your mobile number to login or sign up for rewards.
          </p>
        </motion.div>

        <motion.form
          initial={{
            opacity: 0
          }}
          animate={{
            opacity: 1
          }}
          transition={{
            delay: 0.2
          }}
          onSubmit={handleLogin}
          className="space-y-6">

          <div className="space-y-2">
            <label className="block text-sm font-bold text-softBrown ml-4">
              Mobile Number
            </label>
            <div className="flex gap-3">
              <div className="w-24 flex-shrink-0">
                <div className="w-full bg-white border-2 border-transparent text-softBrown font-bold rounded-full py-4 px-4 shadow-inner-soft flex items-center justify-center">
                  +1 🇺🇸
                </div>
              </div>
              <Input
                type="tel"
                placeholder="555-0123"
                className="flex-1"
                icon={<Smartphone size={18} />} />

            </div>
          </div>

          <div className="pt-4">
            <Button fullWidth type="submit">
              <span>Get Verification Code</span>
              <ArrowRight size={18} />
            </Button>
          </div>

          <p className="text-center text-sm text-softBrown/50 mt-6">
            By continuing, you agree to our Terms of Service and Privacy Policy.
          </p>
        </motion.form>
      </div>
    </div>);

}