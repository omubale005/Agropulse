'use client';

import { useAuth } from '@/context/AuthContext';
import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Leaf, Lock, MapPin, User, Sprout, Tractor } from 'lucide-react';

export default function SignupPage() {
  const { signup, isLoading } = useAuth();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    location: '',
    cropType: '',
    landSize: ''
  });
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      const { email, password, ...profileData } = formData;
      await signup(email, password, profileData);
    } catch (err: any) {
      setError(err.message || 'Failed to create account');
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen" style={{ background: 'var(--surface)', padding: '2rem' }}>
      <div style={{ position: 'absolute', top: '2rem', left: '2rem' }}>
        <Link href="/" className="flex items-center gap-2" style={{ color: 'var(--primary)', fontWeight: '600' }}>
          <ArrowLeft size={18} /> Back to Home
        </Link>
      </div>

      <div className="card" style={{ padding: '3rem 2.5rem', width: '100%', maxWidth: '560px', boxShadow: 'var(--shadow-ambient)' }}>
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <div style={{ background: 'var(--primary)', color: 'var(--on-primary)', display: 'inline-flex', padding: '0.8rem', borderRadius: 'var(--radius-md)', marginBottom: '1rem' }}>
            <Leaf size={28} />
          </div>
          <h2 style={{ margin: 0, fontFamily: 'var(--font-display)', color: 'var(--primary)' }}>Begin Your Harvest</h2>
          <p style={{ color: 'var(--on-surface-variant)', fontSize: '0.9rem', marginTop: '0.5rem' }}>Join the community of digital agronomists.</p>
        </div>
        
        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }} className="grid-responsive">
            <div className="flex flex-col gap-2">
              <label className="label-md">Full Name</label>
              <div style={{ position: 'relative' }}>
                <input name="name" placeholder="John Doe" onChange={handleChange} required style={{ paddingLeft: '2.5rem' }} />
                <User size={16} style={{ position: 'absolute', left: '0.8rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--on-surface-variant)' }} />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label className="label-md">Email Address</label>
              <input name="email" type="email" placeholder="john@example.com" onChange={handleChange} required />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }} className="grid-responsive">
            <div className="flex flex-col gap-2">
              <label className="label-md">Password</label>
              <div style={{ position: 'relative' }}>
                <input name="password" type="password" placeholder="••••••••" onChange={handleChange} required style={{ paddingLeft: '2.5rem' }} />
                <Lock size={16} style={{ position: 'absolute', left: '0.8rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--on-surface-variant)' }} />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label className="label-md">Location</label>
              <div style={{ position: 'relative' }}>
                <input name="location" placeholder="Punjab, India" onChange={handleChange} required style={{ paddingLeft: '2.5rem' }} />
                <MapPin size={16} style={{ position: 'absolute', left: '0.8rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--on-surface-variant)' }} />
              </div>
            </div>
          </div>

          <div className="grid-responsive" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
            <div className="flex flex-col gap-2">
              <label className="label-md">Primary Crop</label>
              <div style={{ position: 'relative' }}>
                <select name="cropType" onChange={handleChange} required style={{ paddingLeft: '2.5rem' }}>
                  <option value="">Select Crop</option>
                  <option value="Wheat">Wheat</option>
                  <option value="Rice">Rice</option>
                  <option value="Corn">Corn</option>
                  <option value="Soybean">Soybean</option>
                </select>
                <Sprout size={16} style={{ position: 'absolute', left: '0.8rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--on-surface-variant)' }} />
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <label className="label-md">Land Size</label>
              <div style={{ position: 'relative' }}>
                <input name="landSize" placeholder="e.g. 10 Acres" onChange={handleChange} required style={{ paddingLeft: '2.5rem' }} />
                <Tractor size={16} style={{ position: 'absolute', left: '0.8rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--on-surface-variant)' }} />
              </div>
            </div>
          </div>

          {error && (
            <div style={{ padding: '1rem', background: 'rgba(186, 26, 26, 0.05)', borderRadius: 'var(--radius-md)', border: '1px solid rgba(186, 26, 26, 0.1)' }}>
              <p style={{ color: 'var(--error)', fontSize: '0.85rem', margin: 0, fontWeight: '500' }}>{error}</p>
            </div>
          )}

          <button 
            type="submit" 
            disabled={isLoading}
            className="btn btn-primary"
            style={{ 
              padding: '1.1rem', 
              marginTop: '1.5rem',
              width: '100%',
              boxShadow: 'var(--shadow-ambient)'
            }}
          >
            {isLoading ? 'Cataloging Farm Data...' : 'Create Science Profile'}
          </button>
        </form>

        <p style={{ textAlign: 'center', marginTop: '2rem', fontSize: '0.9rem', color: 'var(--on-surface-variant)' }}>
          Already using AgroPulse? <Link href="/login" style={{ color: 'var(--primary)', fontWeight: '700' }}>Sign in here</Link>
        </p>
      </div>

      <style jsx>{`
        @media (max-width: 600px) {
          .grid-responsive { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
