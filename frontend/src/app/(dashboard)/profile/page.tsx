'use client';

import { useAuth } from '@/context/AuthContext';
import { User, MapPin, Leaf, Shield, ChevronRight, Award, History, TrendingUp } from 'lucide-react';
import { useState } from 'react';

export default function ProfilePage() {
  const { user } = useAuth();
  const [isEditing, setIsEditing] = useState(false);

  const stats = [
    { label: 'Total Scans', value: '42', icon: History, color: '#10b981' },
    { label: 'Healthy Ratio', value: '92%', icon: Award, color: '#3b82f6' },
    { label: 'Growth Trend', value: '+15%', icon: TrendingUp, color: '#f59e0b' },
  ];

  const profileSections = [
    { title: 'Personal Information', icon: User, items: [
      { label: 'Full Name', value: user?.name },
      { label: 'Email Address', value: user?.email },
      { label: 'Location', value: user?.location },
      { label: 'Farmer ID', value: 'AG-9902' },
    ]},
    { title: 'Farm Configuration', icon: Leaf, items: [
      { label: 'Primary Crop', value: user?.cropType },
      { label: 'Land Size', value: user?.landSize },
      { label: 'Irrigation Type', value: 'Drip System' },
      { label: 'Soil Multi-set', value: 'Clay/Loam' },
    ]},
  ];

  return (
    <div className="flex flex-col gap-10">
      {/* Top Header Section */}
      <section className="glass" style={{ 
        padding: '2rem', 
        borderRadius: '32px', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '1.5rem',
        background: 'linear-gradient(135deg, white 0%, #f9fafb 100%)',
        boxShadow: '0 20px 40px rgba(0,0,0,0.03)'
      }}>
        <div className="flex items-center gap-8">
          <div style={{ 
            width: '90px', 
            height: '90px', 
            background: 'var(--accent)', 
            color: 'var(--primary)', 
            borderRadius: '50%', 
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '2rem',
            border: '4px solid white',
            boxShadow: 'var(--shadow-lg)'
          }}>
            {user?.name?.[0] || <User size={45} />}
          </div>
          <div>
            <div className="flex items-center gap-3" style={{ marginBottom: '0.5rem' }}>
              <h1 style={{ margin: 0, fontSize: '1.6rem' }}>{user?.name}</h1>
              <span style={{ 
                background: '#ecfdf5', 
                color: '#059669', 
                padding: '0.3rem 0.8rem', 
                borderRadius: '100px', 
                fontSize: '0.65rem', 
                fontWeight: '700',
                border: '1px solid #d1fae5'
              }}>
                PRO FARMER
              </span>
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <MapPin size={14} /> {user?.location} • Joined March 2026
            </p>
          </div>
        </div>
        <button 
          onClick={() => setIsEditing(!isEditing)}
          style={{ 
            padding: '0.7rem 1.8rem', 
            background: 'var(--primary)', 
            color: 'white', 
            borderRadius: '14px', 
            fontWeight: '700',
            fontSize: '0.85rem',
            boxShadow: '0 10px 20px rgba(16, 185, 129, 0.2)',
            transition: 'transform 0.2s'
          }}
          className="hover-scale"
        >
          {isEditing ? 'Save Changes' : 'Edit Profile'}
        </button>
      </section>

      {/* Stats Quick View */}
      <section style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
        gap: '1rem' 
      }}>
        {stats.map((stat) => (
          <div key={stat.label} className="glass" style={{ padding: '1.2rem', borderRadius: '20px', textAlign: 'center' }}>
            <div style={{ color: stat.color, marginBottom: '0.5rem' }}>
              <stat.icon size={22} style={{ margin: '0 auto' }} />
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.75rem', margin: 0 }}>{stat.label}</p>
            <h3 style={{ fontSize: '1.4rem', margin: '0.2rem 0' }}>{stat.value}</h3>
          </div>
        ))}
      </section>

      {/* Detailed Info Grid */}
      <div className="grid" style={{ 
        display: 'grid', 
        gridTemplateColumns: '1fr 1fr', 
        gap: '1.5rem' 
      }}>
        {profileSections.map((section) => (
          <section key={section.title} className="glass" style={{ padding: '1.8rem', borderRadius: '28px' }}>
            <div className="flex items-center gap-3" style={{ marginBottom: '1.8rem' }}>
              <div style={{ background: 'var(--accent)', color: 'var(--primary)', padding: '0.5rem', borderRadius: '12px' }}>
                <section.icon size={18} />
              </div>
              <h3 style={{ margin: 0, fontSize: '1rem' }}>{section.title}</h3>
            </div>
            
            <div className="flex flex-col gap-6">
              {section.items.map((item) => (
                <div key={item.label} className="flex justify-between items-center" style={{ borderBottom: '1px solid #f3f4f6', paddingBottom: '0.6rem' }}>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{item.label}</span>
                  <span style={{ fontWeight: '600', fontSize: '0.85rem' }}>{item.value || 'Not set'}</span>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>

      <style jsx>{`
        .hover-scale:active { transform: scale(0.95); }
        @media (max-width: 900px) {
          .grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
