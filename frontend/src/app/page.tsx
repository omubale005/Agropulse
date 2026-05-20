'use client';

import Link from 'next/link';
import { Leaf, ShieldCheck, Zap, MessageSquare, BarChart3, CloudRain, ChevronRight, Menu } from 'lucide-react';

export default function Home() {
  const features = [
    { title: 'Disease Detection', desc: 'Scan crops with AI to identify diseases early.', icon: ShieldCheck, color: 'var(--primary)' },
    { title: 'Health Trends', desc: 'Monitor growth and health patterns over time.', icon: BarChart3, color: '#3b82f6' },
    { title: 'AI Assistant', desc: 'Ask any farming query to our expert AI chatbot.', icon: MessageSquare, color: 'var(--secondary)' },
    { title: 'Smart Alerts', desc: 'Get weather and risk alerts for your location.', icon: CloudRain, color: 'var(--error)' },
  ];

  return (
    <main style={{ background: 'var(--surface)', color: 'var(--on-surface)', fontFamily: 'var(--font-body)' }}>
      {/* Navbar */}
      <nav style={{ 
        padding: '1.5rem 2rem', 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        maxWidth: '1200px', 
        margin: '0 auto',
        position: 'sticky',
        top: 0,
        background: 'rgba(246, 247, 239, 0.8)',
        backdropFilter: 'blur(20px)',
        zIndex: 100,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
          <div style={{ background: 'var(--primary)', color: 'var(--on-primary)', padding: '0.6rem', borderRadius: 'var(--radius-md)' }}>
            <Leaf size={24} />
          </div>
          <span style={{ fontWeight: '800', fontSize: '1.5rem', letterSpacing: '-0.02em', fontFamily: 'var(--font-display)', color: 'var(--primary)' }}>AgroPulse</span>
        </div>
        <div className="hidden-mobile" style={{ display: 'flex', gap: '2.5rem', alignItems: 'center' }}>
          <Link href="/login" style={{ fontWeight: '700', color: 'var(--primary)', fontSize: '0.95rem' }}>Login</Link>
          <Link href="/signup" className="btn btn-primary" style={{ padding: '0.8rem 2rem' }}>
            Get Started
          </Link>
        </div>
        <div className="show-mobile" style={{ display: 'none' }}>
          <Menu color="var(--primary)" />
        </div>
      </nav>

      {/* Hero Section */}
      <section style={{ 
        padding: '6rem 1.5rem 8rem', 
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Abstract Background Shapes */}
        <div style={{ position: 'absolute', top: '10%', left: '5%', width: '400px', height: '400px', background: 'radial-gradient(circle, rgba(56,102,49,0.08) 0%, transparent 70%)', zIndex: 0 }} />
        
        <div style={{ maxWidth: '1000px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
          <div className="label-md" style={{ 
            display: 'inline-flex', 
            alignItems: 'center', 
            gap: '0.6rem', 
            background: 'var(--primary-container)', 
            color: 'var(--primary)', 
            padding: '0.6rem 1.5rem', 
            borderRadius: 'var(--radius-full)', 
            marginBottom: '2.5rem',
            boxShadow: 'var(--shadow-ambient)'
          }}>
            <Zap size={14} fill="var(--primary)" /> NEW: AI Disease Detection v2.0
          </div>
          <h1 className="display-lg" style={{ marginBottom: '1.5rem', color: 'var(--primary)', fontSize: '2.5rem' }}>
            Farming Intelligence <br />
            <span style={{ color: 'var(--secondary)' }}>Grounded in Science.</span>
          </h1>
          <p style={{ fontSize: '1.15rem', color: 'var(--on-surface-variant)', marginBottom: '3rem', maxWidth: '600px', margin: '0 auto', lineHeight: '1.5' }}>
            Transform your crop management with world-class AI monitoring designed for the precision laboratory of the field.
          </p>
          <div className="flex gap-4" style={{ justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/signup" className="btn btn-primary" style={{ 
              padding: '1.25rem 3.5rem', 
              fontSize: '1.1rem',
              boxShadow: 'var(--shadow-ambient)'
            }}>
              Start Monitoring <ChevronRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="surface-low" style={{ padding: '6rem 1.5rem', maxWidth: '100%', margin: '0 auto' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <p className="label-md" style={{ color: 'var(--primary)', marginBottom: '0.75rem', fontSize: '0.7rem' }}>Capability Matrix</p>
            <h2 style={{ fontSize: '1.85rem', fontFamily: 'var(--font-display)' }}>Precision Tools for Modern Growers</h2>
          </div>
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', 
            gap: '2.5rem' 
          }}>
            {features.map((f) => (
              <div key={f.title} className="card hover-lift" style={{ 
                padding: '3rem', 
              }}>
                <div style={{ 
                  background: `${f.color}15`, 
                  color: f.color, 
                  width: '64px', 
                  height: '64px', 
                  borderRadius: 'var(--radius-md)', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center', 
                  marginBottom: '2rem' 
                }}>
                  <f.icon size={32} />
                </div>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--on-surface)' }}>{f.title}</h3>
                <p style={{ color: 'var(--on-surface-variant)', lineHeight: 1.7, margin: 0, fontSize: '1rem' }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Hero 2 - CTA */}
      <section style={{ padding: '8rem 1.5rem' }}>
        <div className="hero-gradient" style={{ 
          maxWidth: '1200px',
          margin: '0 auto',
          borderRadius: 'var(--radius-xl)',
          padding: '8rem 2rem',
          textAlign: 'center',
          color: 'var(--on-primary)',
          position: 'relative',
          overflow: 'hidden',
          boxShadow: 'var(--shadow-ambient)'
        }}>
          <div style={{ position: 'relative', zIndex: 1, maxWidth: '700px', margin: '0 auto' }}>
            <p className="label-md" style={{ color: 'var(--on-primary)', marginBottom: '1.5rem', opacity: 0.9 }}>Digital Agronomy</p>
            <h2 style={{ fontSize: '3.5rem', marginBottom: '2rem', color: 'var(--on-primary)', fontFamily: 'var(--font-display)', lineHeight: 1.1 }}>
              The future of agriculture is <br />predictive.
            </h2>
            <p style={{ fontSize: '1.25rem', opacity: 0.8, marginBottom: '4rem', lineHeight: 1.6 }}>
              Join thousands of high-performance farms scaling their intelligence with AgroPulse.
            </p>
            <Link href="/signup" className="btn btn-secondary" style={{ 
              padding: '1.25rem 3.5rem', 
              fontSize: '1.1rem',
            }}>
              Begin Your Journey
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ padding: '6rem 2rem 4rem', background: 'var(--surface-container-low)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '4rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '1.5rem' }}>
              <Leaf size={28} color="var(--primary)" />
              <span style={{ fontWeight: '800', fontSize: '1.3rem', fontFamily: 'var(--font-display)', color: 'var(--primary)' }}>AgroPulse</span>
            </div>
            <p style={{ fontSize: '0.95rem', color: 'var(--on-surface-variant)', maxWidth: '300px', lineHeight: 1.6 }}>The Digital Agronomist. Precision laboratory reports for the modern field.</p>
            <p style={{ fontSize: '0.85rem', color: 'var(--on-surface-variant)', marginTop: '2rem', opacity: 0.6 }}>© 2026 AgroPulse Digital Agriculture.</p>
          </div>
          <div style={{ display: 'flex', gap: '5rem' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
              <span className="label-md" style={{ color: 'var(--on-surface)' }}>Scientific Legal</span>
              <Link href="#" style={{ fontSize: '0.95rem', color: 'var(--on-surface-variant)' }}>Privacy Policy</Link>
              <Link href="#" style={{ fontSize: '0.95rem', color: 'var(--on-surface-variant)' }}>Terms of Service</Link>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
              <span className="label-md" style={{ color: 'var(--on-surface)' }}>Laboratory</span>
              <Link href="#" style={{ fontSize: '0.95rem', color: 'var(--on-surface-variant)' }}>API Specs</Link>
              <Link href="#" style={{ fontSize: '0.95rem', color: 'var(--on-surface-variant)' }}>Field Guides</Link>
            </div>
          </div>
        </div>
      </footer>

      <style jsx global>{`
        .hover-lift { transition: all 0.4s cubic-bezier(0.165, 0.84, 0.44, 1); }
        .hover-lift:hover { transform: translateY(-12px); background-color: var(--surface-bright); }
        
        @media (max-width: 768px) {
          .display-lg { font-size: 2.5rem !important; }
          .hidden-mobile { display: none !important; }
          .show-mobile { display: block !important; }
        }
      `}</style>
    </main>
  );
}
