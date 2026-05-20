'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/utils/supabase';
import { User as SupabaseUser } from '@supabase/supabase-js';

interface UserProfile {
  name: string;
  location: string;
  cropType: string;
  landSize: string;
  email: string;
}

interface AuthContextType {
  user: SupabaseUser | null;
  profile: UserProfile | null;
  login: (email: string, pass: string) => Promise<void>;
  signup: (email: string, pass: string, profileData: Omit<UserProfile, 'email'>) => Promise<void>;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<SupabaseUser | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    // Check active sessions and sets the user
    const getSession = async () => {
      // Mock session for development
      const isMockLoggedIn = localStorage.getItem('mock_logged_in') === 'true';
      if (isMockLoggedIn) {
        setUser({ id: 'mock-123', email: 'farmer@example.com' } as SupabaseUser);
        setProfile({
          name: 'Demo Farmer',
          email: 'farmer@example.com',
          location: 'California, USA',
          cropType: 'Corn',
          landSize: '50 Acres'
        });
      } else {
        setUser(null);
        setProfile(null);
      }
      setIsLoading(false);
    };

    getSession();

    // Listen for changes on auth state (sign in, sign out, etc.)
    // Bypassed for mock auth
    return () => {};
  }, []);

  const login = async (email: string, pass: string) => {
    setIsLoading(true);
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 800));
    
    // Accept any credentials for testing
    localStorage.setItem('mock_logged_in', 'true');
    setUser({ id: 'mock-123', email } as SupabaseUser);
    setProfile({
      name: email.split('@')[0],
      email,
      location: 'California, USA',
      cropType: 'Corn',
      landSize: '50 Acres'
    });

    router.push('/dashboard');
    setIsLoading(false);
  };

  const signup = async (email: string, pass: string, profileData: Omit<UserProfile, 'email'>) => {
    setIsLoading(true);
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 800));
    
    localStorage.setItem('mock_logged_in', 'true');
    setUser({ id: 'mock-123', email } as SupabaseUser);
    setProfile({
      name: profileData.name,
      email,
      location: profileData.location,
      cropType: profileData.cropType,
      landSize: profileData.landSize
    });

    router.push('/dashboard');
    setIsLoading(false);
  };

  const logout = async () => {
    localStorage.removeItem('mock_logged_in');
    setUser(null);
    setProfile(null);
    router.push('/');
  };

  return (
    <AuthContext.Provider value={{ user, profile, login, signup, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
