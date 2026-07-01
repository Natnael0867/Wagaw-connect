import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { User } from '@supabase/supabase-js';
import { supabase } from './supabase';
import { useAuth } from './auth';
import type { AdminRole, AdminPermission } from './types';

type AdminUser = {
  email: string;
  role: AdminRole;
  name: string;
};

const ROLE_PERMISSIONS: Record<string, AdminPermission[]> = {
  super_admin: [
    'view_dashboard', 'manage_users', 'verify_freelancers', 'moderate_jobs',
    'manage_payments', 'approve_withdrawals', 'manage_tickets', 'manage_settings',
    'view_audit_logs',
  ],
  admin: [
    'view_dashboard', 'manage_users', 'verify_freelancers', 'moderate_jobs',
    'manage_payments', 'approve_withdrawals', 'manage_tickets', 'view_audit_logs',
  ],
  moderator: [
    'view_dashboard', 'verify_freelancers', 'moderate_jobs', 'manage_tickets',
  ],
};

type AdminContextValue = {
  admin: AdminUser | null;
  loading: boolean;
  hasPermission: (perm: AdminPermission) => boolean;
  signIn: (email: string, password: string) => Promise<{ error: string | null }>;
  signOut: () => Promise<void>;
};

const AdminContext = createContext<AdminContextValue | undefined>(undefined);

const STORAGE_KEY = 'wagaw-admin-session';

export function AdminProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const [admin, setAdmin] = useState<AdminUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        setAdmin(JSON.parse(stored));
      } catch {
        localStorage.removeItem(STORAGE_KEY);
      }
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    if (!user) {
      setAdmin(null);
      localStorage.removeItem(STORAGE_KEY);
    }
  }, [user]);

  const signIn = async (email: string, password: string) => {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) return { error: error.message };

    const authUser = data.user as User | null;
    if (!authUser) return { error: 'Sign-in failed. Please try again.' };

    const { data: freelancer } = await supabase
      .from('freelancers')
      .select('admin_role, full_name')
      .eq('user_id', authUser.id)
      .maybeSingle();

    let role: AdminRole = null;
    let name = email;

    if (freelancer && (freelancer as { admin_role?: string }).admin_role) {
      role = (freelancer as { admin_role: string }).admin_role as AdminRole;
      name = (freelancer as { full_name: string }).full_name;
    } else if (email === 'admin@wagawconnect.com') {
      role = 'super_admin';
    } else {
      await supabase.auth.signOut();
      return { error: 'Access denied. You do not have administrator privileges.' };
    }

    const adminUser: AdminUser = { email, role, name };
    setAdmin(adminUser);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(adminUser));
    return { error: null };
  };

  const signOut = async () => {
    await supabase.auth.signOut();
    setAdmin(null);
    localStorage.removeItem(STORAGE_KEY);
  };

  const hasPermission = (perm: AdminPermission) => {
    if (!admin || !admin.role) return false;
    const perms = ROLE_PERMISSIONS[admin.role] || [];
    return perms.includes(perm);
  };

  return (
    <AdminContext.Provider value={{ admin, loading, hasPermission, signIn, signOut }}>
      {children}
    </AdminContext.Provider>
  );
}

export function useAdmin() {
  const ctx = useContext(AdminContext);
  if (!ctx) throw new Error('useAdmin must be used within AdminProvider');
  return ctx;
}
