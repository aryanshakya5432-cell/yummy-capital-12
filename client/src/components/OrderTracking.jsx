import React, { useEffect, useState } from 'react';
import { X, CheckCircle, Clock, Package, Bike, Home, ChefHat } from 'lucide-react';

const STATUSES = [
  { label: 'Order Placed', icon: CheckCircle, color: 'text-accent' },
  { label: 'Confirmed', icon: Clock, color: 'text-blue-400' },
  { label: 'Preparing', icon: ChefHat, color: 'text-orange-400' },
  { label: 'Ready for Pickup', icon: Package, color: 'text-success' },
  { label: 'Out for Delivery', icon: Bike, color: 'text-purple-400' },
  { label: 'Delivered', icon: Home, color: 'text-success' },
];

export default function OrderTracking({ orderId, onClose }) {
  const [order, setOrder] = useState(null);
  const [timeLeft, setTimeLeft] = useState(30 * 60);

  useEffect(() => {
    if (!orderId) return;
    const API = import.meta.env.VITE_API_URL || '';
    const poll = async () => {
      try {
        const res = await fetch(`${API}/api/orders/${orderId}`);
        const data = await res.json();
        setOrder(data);
      } catch {}
    };
    poll();
    const interval = setInterval(poll, 5000);
    return () => clearInterval(interval);
  }, [orderId]);

  useEffect(() => {
    if (timeLeft <= 0) return;
    const timer = setInterval(() => setTimeLeft(t => t - 1), 1000);
    return () => clearInterval(timer);
  }, [timeLeft]);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const currentIdx = order ? order.statusIndex : 0;

  return (
    <div className="fixed inset-0 z-60 flex items-center justify-center p-4" style={{ zIndex: 100 }}>
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose} />
      <div className="relative glass rounded-3xl p-6 w-full max-w-md" style={{ border: '1px solid rgba(255,215,0,0.2)' }}>
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="font-display font-bold text-xl text-white">Order Tracking</h2>
            <p className="text-accent text-sm font-medium">#{orderId}</p>
          </div>
          <button onClick={onClose} className="w-8 h-8 rounded-full bg-grayDark flex items-center justify-center hover:bg-white/10 transition-colors">
            <X size={16} />
          </button>
        </div>

        {/* Timer */}
        {currentIdx < 5 && (
          <div className="bg-accent/10 border border-accent/20 rounded-2xl p-4 mb-6 text-center">
            <p className="text-gray-400 text-sm mb-1">Estimated delivery in</p>
            <p className="font-display text-4xl font-bold text-accent">
              {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
            </p>
          </div>
        )}

        {/* Status timeline */}
        <div className="space-y-4">
          {STATUSES.map((status, idx) => {
            const Icon = status.icon;
            const isCompleted = idx <= currentIdx;
            const isCurrent = idx === currentIdx;
            return (
              <div key={status.label} className="flex items-center gap-4">
                <div className="relative flex flex-col items-center">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-500 ${
                      isCompleted
                        ? 'bg-accent text-primary shadow-lg'
                        : 'bg-grayDark border border-white/10 text-gray-600'
                    } ${isCurrent ? 'pulse-glow' : ''}`}
                  >
                    <Icon size={18} />
                  </div>
                  {idx < STATUSES.length - 1 && (
                    <div className={`w-0.5 h-6 mt-1 transition-all duration-500 ${isCompleted ? 'bg-accent' : 'bg-white/10'}`} />
                  )}
                </div>
                <div className={`pb-4 ${isCompleted ? 'opacity-100' : 'opacity-30'}`}>
                  <p className={`font-medium text-sm ${isCurrent ? 'text-accent' : 'text-white'}`}>{status.label}</p>
                  {isCurrent && (
                    <p className="text-gray-500 text-xs">In progress...</p>
                  )}
                  {idx < currentIdx && (
                    <p className="text-gray-500 text-xs">✓ Done</p>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {currentIdx === 5 && (
          <div className="mt-6 text-center">
            <div className="text-4xl mb-2">🎉</div>
            <p className="text-success font-bold text-lg">Order Delivered!</p>
            <p className="text-gray-400 text-sm">Enjoy your meal!</p>
          </div>
        )}
      </div>
    </div>
  );
}
