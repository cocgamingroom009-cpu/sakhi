
import React, { useEffect, useState } from 'react';
import { getOrders } from '../services/orderService';
import { CustomOrder } from '../types';
import { Package, Phone, Ruler, Lock, LogOut } from 'lucide-react';

const Admin: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [orders, setOrders] = useState<CustomOrder[]>([]);

  useEffect(() => {
    // Check for existing session
    const session = sessionStorage.getItem('sakhi_admin_session');
    if (session === 'true') {
      setIsAuthenticated(true);
      setOrders(getOrders());
    }
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Hardcoded credentials for demonstration
    if (username === 'admin' && password === 'sakhi@123') {
      sessionStorage.setItem('sakhi_admin_session', 'true');
      setIsAuthenticated(true);
      setOrders(getOrders());
      setError('');
    } else {
      setError('Invalid ID or Password');
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem('sakhi_admin_session');
    setIsAuthenticated(false);
    setUsername('');
    setPassword('');
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center bg-sakhi-subtle px-4">
        <div className="bg-white p-8 md:p-12 rounded-2xl shadow-xl w-full max-w-md border border-sakhi-dark/10">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-sakhi-bg rounded-full flex items-center justify-center mx-auto mb-4">
              <Lock className="text-sakhi-dark w-8 h-8" />
            </div>
            <h1 className="font-serif text-2xl text-sakhi-dark">Admin Access</h1>
            <p className="text-stone-500 text-sm mt-2">Please login to view orders</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-xs font-bold text-sakhi-dark uppercase tracking-widest mb-2">Admin ID</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full bg-stone-50 border border-sakhi-dark/20 rounded-lg px-4 py-3 focus:outline-none focus:border-sakhi-dark"
                placeholder="Enter ID"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-sakhi-dark uppercase tracking-widest mb-2">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-stone-50 border border-sakhi-dark/20 rounded-lg px-4 py-3 focus:outline-none focus:border-sakhi-dark"
                placeholder="Enter Password"
              />
            </div>
            
            {error && <p className="text-red-500 text-sm text-center">{error}</p>}

            <button
              type="submit"
              className="w-full bg-sakhi-dark text-white py-3 rounded-xl font-serif tracking-wide hover:bg-sakhi-light transition-colors shadow-md"
            >
              Secure Login
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-stone-50 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-serif text-sakhi-dark">Order Dashboard</h1>
          <button 
            onClick={handleLogout}
            className="flex items-center gap-2 text-stone-500 hover:text-red-500 transition-colors text-sm font-medium px-4 py-2 rounded-lg hover:bg-red-50"
          >
            <LogOut size={16} /> Logout
          </button>
        </div>
        
        {orders.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-xl border border-stone-200 shadow-sm">
            <Package className="mx-auto h-12 w-12 text-stone-300 mb-4" />
            <h3 className="text-lg font-medium text-stone-900">No orders yet</h3>
            <p className="text-stone-500">Orders placed by customers will appear here.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6">
            {orders.map((order) => (
              <div key={order.id} className="bg-white rounded-xl p-6 shadow-sm border border-sakhi-dark/10 flex flex-col md:flex-row gap-6 animate-fade-in">
                
                {/* Basic Info */}
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="bg-sakhi-bg text-sakhi-dark text-xs font-bold px-2 py-1 rounded-md uppercase tracking-wider">
                      {order.status}
                    </span>
                    <span className="text-xs text-stone-400">ID: #{order.id}</span>
                    <span className="text-xs text-stone-400 ml-auto">{new Date(order.date).toLocaleDateString()}</span>
                  </div>
                  <h3 className="font-serif text-xl text-stone-800">{order.personalDetails.fullName}</h3>
                  <div className="flex items-center gap-2 text-sm text-stone-500 mt-1">
                    <Phone size={14} /> {order.personalDetails.phone}
                  </div>
                  <p className="text-sm text-stone-500 mt-1">{order.personalDetails.email}</p>
                </div>

                {/* Product & Customization */}
                <div className="flex-1 border-l border-stone-100 pl-0 md:pl-6">
                  <div className="flex items-center gap-2 text-sakhi-dark font-bold text-sm uppercase mb-2">
                    <Package size={16} /> Order Details
                  </div>
                  <p className="font-medium text-stone-800">{order.productName}</p>
                  <div className="grid grid-cols-2 gap-2 mt-2 text-sm text-stone-600">
                    <div><span className="text-stone-400">Fabric:</span> {order.customization.fabric}</div>
                    <div><span className="text-stone-400">Color:</span> {order.customization.color || 'N/A'}</div>
                    <div><span className="text-stone-400">Neck:</span> {order.customization.neckDesign}</div>
                    <div><span className="text-stone-400">Sleeve:</span> {order.customization.sleeveStyle}</div>
                  </div>
                </div>

                {/* Measurements Summary */}
                <div className="flex-1 border-l border-stone-100 pl-0 md:pl-6">
                   <div className="flex items-center gap-2 text-sakhi-dark font-bold text-sm uppercase mb-2">
                    <Ruler size={16} /> Measurements
                  </div>
                  <div className="grid grid-cols-3 gap-y-1 gap-x-2 text-xs text-stone-600">
                    <div className="bg-stone-50 p-1 rounded">Bust: {order.measurements.bust}"</div>
                    <div className="bg-stone-50 p-1 rounded">Waist: {order.measurements.waist}"</div>
                    <div className="bg-stone-50 p-1 rounded">Hip: {order.measurements.hip}"</div>
                    <div className="bg-stone-50 p-1 rounded">Shldr: {order.measurements.shoulder}"</div>
                    <div className="bg-stone-50 p-1 rounded">Len: {order.measurements.fullLength}"</div>
                  </div>
                  {order.customization.referenceImage && (
                    <div className="mt-4">
                      <span className="text-xs text-sakhi-accent underline cursor-pointer hover:text-sakhi-dark">View Reference Image</span>
                    </div>
                  )}
                </div>

              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Admin;
