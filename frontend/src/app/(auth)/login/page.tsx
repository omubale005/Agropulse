'use client';

import { useAuth } from '@/context/AuthContext';
import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Leaf, Lock } from 'lucide-react';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login, isLoading } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      await login(email, password);
    } catch (err: any) {
      setError(err.message || 'Invalid email or password');
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen" style={{ background: 'var(--surface)' }}>
      <div style={{ position: 'absolute', top: '2rem', left: '2rem' }}>
        <Link href="/" className="flex items-center gap-2" style={{ color: 'var(--primary)', fontWeight: '600' }}>
          <ArrowLeft size={18} /> Back to Home
        </Link>
      </div>

      <div className="card" style={{ padding: '3rem 2.5rem', width: '100%', maxWidth: '420px', boxShadow: 'var(--shadow-ambient)' }}>
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <div style={{ background: 'var(--primary)', color: 'var(--on-primary)', display: 'inline-flex', padding: '0.8rem', borderRadius: 'var(--radius-md)', marginBottom: '1rem' }}>
            <Leaf size={28} />
          </div>
          <h2 style={{ margin: 0, fontFamily: 'var(--font-display)', color: 'var(--primary)' }}>Welcome Back</h2>
          <p style={{ color: 'var(--on-surface-variant)', fontSize: '0.9rem', marginTop: '0.5rem' }}>The laboratory of the field awaits.</p>
        </div>
        
        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <label className="label-md" style={{ color: 'var(--on-surface)' }}>Email Address</label>
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="farmer@example.com"
              required
            />
          </div>
          
          <div className="flex flex-col gap-2">
            <label className="label-md" style={{ color: 'var(--on-surface)' }}>Password</label>
            <div style={{ position: 'relative' }}>
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                style={{ paddingLeft: '3rem' }}
              />
              <Lock size={16} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--on-surface-variant)' }} />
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
              marginTop: '0.5rem',
              width: '100%',
              boxShadow: 'var(--shadow-ambient)'
            }}
          >
            {isLoading ? 'Verifying Credentials...' : 'Sign In to Dashboard'}
          </button>
        </form>

        <p style={{ textAlign: 'center', marginTop: '2rem', fontSize: '0.9rem', color: 'var(--on-surface-variant)' }}>
          New to AgroPulse? <Link href="/signup" style={{ color: 'var(--primary)', fontWeight: '700' }}>Create scientific account</Link>
        </p>
      </div>
    </div>
  );
}
