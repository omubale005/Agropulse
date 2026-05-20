'use client';

import { useAuth } from '@/context/AuthContext';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  Leaf, 
  MessageSquare, 
  User, 
  LogOut,
  Bell,
  Menu,
  X,
  Wind,
  Droplets,
  Waves
} from 'lucide-react';
import { useState } from 'react';
import AlertsSidebar from '@/components/AlertsSidebar';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const { user, profile, logout } = useAuth();
  const pathname = usePathname();
  const [isSidebarHovered, setSidebarHovered] = useState(false);
  const [isAlertsOpen, setIsAlertsOpen] = useState(false);

  const navItems = [
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { name: 'Air Monitoring', href: '/monitoring/air', icon: Wind },
    { name: 'Soil Monitoring', href: '/monitoring/soil', icon: Droplets },
    { name: 'Water Monitoring', href: '/monitoring/water', icon: Waves },
    { name: 'Disease Detection', href: '/detect', icon: Leaf },
    { name: 'Assistant', href: '/chat', icon: MessageSquare },
    { name: 'Profile', href: '/profile', icon: User },
  ];

  const sidebarWidth = isSidebarHovered ? '260px' : '80px';

  return (
    <div className="flex" style={{ minHeight: '100vh', background: 'var(--surface)' }}>
      {/* Sidebar - Desktop */}
      <aside 
        className={`hide-mobile`} 
        onMouseEnter={() => setSidebarHovered(true)}
        onMouseLeave={() => setSidebarHovered(false)}
        style={{ 
          width: sidebarWidth, 
          background: 'var(--surface-container-low)', 
          padding: '2rem 1rem',
          display: 'flex',
          flexDirection: 'column',
          position: 'fixed',
          height: '100vh',
          zIndex: 100,
          transition: 'width 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          overflow: 'hidden',
          boxShadow: isSidebarHovered ? 'var(--shadow-ambient)' : 'none'
        }}
      >
        <div style={{ marginBottom: '3rem', padding: '0 0.8rem', whiteSpace: 'nowrap', opacity: isSidebarHovered ? 1 : 0, transition: 'opacity 0.2s' }}>
          <h2 style={{ fontSize: '1.5rem', color: 'var(--primary)', margin: 0, fontFamily: 'var(--font-display)' }}>AgroPulse</h2>
          <p className="label-md" style={{ color: 'var(--on-surface-variant)' }}>Smart Farming Platform</p>
        </div>
        {!isSidebarHovered && (
          <div style={{ position: 'absolute', top: '2rem', left: '50%', transform: 'translateX(-50%)', color: 'var(--primary)' }}>
            <Leaf size={32} />
          </div>
        )}

        <nav className="flex flex-col gap-2" style={{ flex: 1 }}>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link 
                key={item.name} 
                href={item.href}
                className="flex items-center"
                style={{
                  padding: '0.8rem',
                  borderRadius: 'var(--radius-full)',
                  background: isActive ? 'var(--primary-container)' : 'transparent',
                  color: isActive ? 'var(--primary)' : 'var(--on-surface-variant)',
                  fontWeight: isActive ? '600' : '500',
                  transition: 'all 0.2s',
                  gap: isSidebarHovered ? '1rem' : '0',
                  justifyContent: isSidebarHovered ? 'flex-start' : 'center'
                }}
              >
                <Icon size={22} style={{ minWidth: '22px' }} />
                <span style={{ 
                  opacity: isSidebarHovered ? 1 : 0, 
                  width: isSidebarHovered ? 'auto' : 0,
                  transition: 'opacity 0.2s',
                  whiteSpace: 'nowrap'
                }}>
                  {item.name}
                </span>
              </Link>
            );
          })}
        </nav>

        <button 
          onClick={logout}
          className="flex items-center"
          style={{
            padding: '0.8rem',
            borderRadius: 'var(--radius-full)',
            color: 'var(--error)',
            fontWeight: '600',
            marginTop: 'auto',
            gap: isSidebarHovered ? '1rem' : '0',
            justifyContent: isSidebarHovered ? 'flex-start' : 'center',
            transition: 'all 0.2s'
          }}
        >
          <LogOut size={22} style={{ minWidth: '22px' }} />
          <span style={{ 
            opacity: isSidebarHovered ? 1 : 0, 
            width: isSidebarHovered ? 'auto' : 0,
            transition: 'opacity 0.2s',
            whiteSpace: 'nowrap'
          }}>
            Logout
          </span>
        </button>
      </aside>

      {/* Mobile Header (omitted for brevity, keep as is) */}
      {/* ... */}

      {/* Main Content */}
      <main style={{ 
        flex: 1, 
        marginLeft: isSidebarHovered ? '260px' : '80px', 
        padding: '3rem',
        minWidth: 0,
        transition: 'margin-left 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
      }}>
        <header className="flex justify-between items-center" style={{ marginBottom: '4rem' }}>
          <div>
            <h1 style={{ marginBottom: '0.4rem', fontFamily: 'var(--font-display)', fontSize: '1.85rem' }}>Welcome, {profile?.name || 'Farmer'}</h1>
            <p style={{ color: 'var(--on-surface-variant)', margin: 0, fontSize: '0.9rem' }}>Here is what's happening on your farm today.</p>
          </div>
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsAlertsOpen(true)}
              style={{ 
                padding: '0.6rem', 
                borderRadius: 'var(--radius-full)', 
                background: 'var(--surface-container-lowest)', 
                boxShadow: 'var(--shadow-ambient)',
                color: 'var(--primary)',
                position: 'relative'
              }}
            >
              <Bell size={18} />
              <span style={{ position: 'absolute', top: 0, right: 0, width: '8px', height: '8px', background: 'var(--error)', borderRadius: 'var(--radius-full)', border: '2px solid var(--surface-container-lowest)' }}></span>
            </button>
            <div style={{ textAlign: 'right' }}>
              <p style={{ fontWeight: '700', margin: 0, color: 'var(--on-surface)', fontSize: '0.85rem' }}>{profile?.name}</p>
              <p className="label-md" style={{ color: 'var(--on-surface-variant)', marginBottom: 0, fontSize: '0.65rem' }}>{profile?.location}</p>
            </div>
          </div>
        </header>

        {children}
      </main>

      <AlertsSidebar isOpen={isAlertsOpen} onClose={() => setIsAlertsOpen(false)} />

      <style jsx global>{`
        @media (max-width: 992px) {
          main { margin-left: 0 !important; padding-top: 5rem !important; }
          .hide-mobile { display: none !important; }
          .flex-mobile { display: flex !important; }
        }
      `}</style>
    </div>
  );
}
