import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { SplashScreen } from './screens/SplashScreen';
import { LanguageSelector } from './screens/LanguageSelector';
import { PhoneAuth } from './screens/PhoneAuth';
import { HomeScreen } from './screens/HomeScreen';
import { MenuScreen } from './screens/MenuScreen';
import { RewardsScreen } from './screens/RewardsScreen';
import { ProfileScreen } from './screens/ProfileScreen';
import { BottomNav } from './components/BottomNav';
export function App() {
  return <Router>
      <div className="font-quicksand text-softBrown antialiased selection:bg-peach selection:text-softBrown">
        <Routes>
          <Route path="/" element={<SplashScreen />} />
          <Route path="/language" element={<LanguageSelector />} />
          <Route path="/auth" element={<PhoneAuth />} />
          <Route path="/home" element={<HomeScreen />} />
          <Route path="/menu" element={<MenuScreen />} />
          <Route path="/rewards" element={<RewardsScreen />} />
          <Route path="/profile" element={<ProfileScreen />} />
        </Routes>
        <BottomNav />
      </div>
    </Router>;
}