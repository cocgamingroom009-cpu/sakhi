
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import OrderPage from './pages/OrderPage';
import Admin from './pages/Admin';

const SplashScreen: React.FC = () => (
  <div className="fixed inset-0 z-[100] bg-sakhi-bg flex items-center justify-center animate-fade-out">
    <div className="flex flex-col items-center animate-pulse">
        <img 
           src="/logo.svg" 
           alt="Sakhi Attires" 
           className="h-40 md:h-64 w-auto object-contain drop-shadow-xl"
        />
        <div className="mt-8 h-1 w-24 bg-sakhi-dark/20 rounded-full overflow-hidden">
            <div className="h-full bg-sakhi-dark animate-loading-bar w-1/2"></div>
        </div>
    </div>
  </div>
);

const App: React.FC = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate initial loading time for a smoother experience
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {loading && <SplashScreen />}
      <HashRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="order" element={<OrderPage />} />
          </Route>
          <Route path="/admin" element={<Admin />} />
        </Routes>
      </HashRouter>
    </>
  );
};

export default App;
