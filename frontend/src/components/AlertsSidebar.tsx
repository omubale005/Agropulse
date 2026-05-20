'use client';

import { useState, useEffect } from 'react';
import { useSensors } from '@/context/SensorContext';
import { Bell, AlertTriangle, AlertCircle, Info, X, ChevronRight } from 'lucide-react';

interface Alert {
  id: string;
  type: 'critical' | 'warning' | 'info';
  message: string;
  time: string;
  read: boolean;
}

export default function AlertsSidebar({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const { sensors } = useSensors();
  const [alerts, setAlerts] = useState<Alert[]>([]);

  useEffect(() => {
    const newAlerts: Alert[] = [];
    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    if (sensors.soil.moisture < 30) {
      newAlerts.push({
        id: `soil-${Date.now()}`,
        type: 'critical',
        message: 'Critical: Soil moisture below 30%. Irrigation required.',
        time: now,
        read: false,
      });
    }

    if (sensors.air.humidity > 85) {
      newAlerts.push({
        id: `air-${Date.now()}`,
        type: 'warning',
        message: 'Warning: High humidity levels. Risk of fungal infection.',
        time: now,
        read: false,
      });
    }

    if (newAlerts.length > 0) {
      setAlerts(prev => {
        // Only add if message is different from the last one to avoid spam
        const lastAlert = prev[0];
        const filteredNew = newAlerts.filter(na => !lastAlert || na.message !== lastAlert.message);
        return [...filteredNew, ...prev].slice(0, 20);
      });
    }
  }, [sensors]);

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div 
          onClick={onClose}
          style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.1)', backdropFilter: 'blur(4px)', zIndex: 200 }}
        />
      )}

      {/* Sidebar */}
      <div 
        style={{ 
          position: 'fixed', 
          top: 0, 
          right: isOpen ? 0 : '-320px', 
          width: '320px', 
          height: '100vh', 
          background: 'white', 
          boxShadow: '-10px 0 30px rgba(0,0,0,0.1)', 
          zIndex: 201, 
          transition: 'right 0.3s ease',
          display: 'flex',
          flexDirection: 'column'
        }}
      >
        <div style={{ padding: '1.2rem', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }} className="flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Bell size={18} color="var(--primary)" />
            <h2 style={{ margin: 0, fontSize: '1rem' }}>System Alerts</h2>
          </div>
          <button onClick={onClose} style={{ padding: '0.5rem', borderRadius: '50%', background: '#f3f4f6' }}>
            <X size={16} />
          </button>
        </div>

        <div style={{ flex: 1, overflowY: 'auto', padding: '1rem' }} className="flex flex-col gap-4">
          {alerts.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '4rem 2rem', color: 'var(--text-muted)' }}>
              <Bell size={48} style={{ margin: '0 auto 1rem', opacity: 0.2 }} />
              <p>No active alerts at the moment.</p>
              <p style={{ fontSize: '0.8rem' }}>The system is monitoring in real-time.</p>
            </div>
          ) : (
            alerts.map((alert) => (
              <div 
                key={alert.id} 
                className="glass" 
                style={{ 
                  padding: '1rem', 
                  borderRadius: '12px', 
                  borderLeft: `4px solid ${
                    alert.type === 'critical' ? '#ef4444' : alert.type === 'warning' ? '#f59e0b' : '#3b82f6'
                  }`,
                  background: alert.type === 'critical' ? '#fef2f2' : alert.type === 'warning' ? '#fffbeb' : '#eff6ff'
                }}
              >
                <div className="flex justify-between items-start" style={{ marginBottom: '0.5rem' }}>
                  <div className="flex items-center gap-2">
                    {alert.type === 'critical' ? <AlertCircle size={16} color="#ef4444" /> : <AlertTriangle size={16} color="#f59e0b" />}
                    <span style={{ fontSize: '0.7rem', fontWeight: '700', textTransform: 'uppercase', color: alert.type === 'critical' ? '#991b1b' : '#92400e' }}>
                      {alert.type}
                    </span>
                  </div>
                  <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{alert.time}</span>
                </div>
                <p style={{ fontSize: '0.85rem', margin: 0, color: alert.type === 'critical' ? '#991b1b' : '#92400e', lineHeight: '1.4' }}>
                  {alert.message}
                </p>
              </div>
            ))
          )}
        </div>

        <div style={{ padding: '1rem', borderTop: '1px solid var(--border)' }}>
          <button className="w-full py-3 bg-gray-50 text-gray-600 rounded-xl text-sm font-semibold hover:bg-gray-100 transition-colors">
            View All Notifications History
          </button>
        </div>
      </div>
    </>
  );
}
