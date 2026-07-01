import { useEffect, useState } from 'react';
import { Settings, Save, RotateCcw, CheckCircle2, Shield, Globe, DollarSign, Bell } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { useAdmin } from '../../lib/admin-auth';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { AdminCard, AdminButton, AdminLoading, AdminEmptyState, AdminBadge } from '../../components/admin/AdminUI';
import type { SiteSetting } from '../../lib/types';

type SettingGroup = {
  title: string;
  icon: typeof Shield;
  keys: string[];
};

const settingGroups: SettingGroup[] = [
  { title: 'Platform', icon: Globe, keys: ['platform_name', 'maintenance_mode', 'signup_enabled', 'blog_enabled'] },
  { title: 'Commission & Fees', icon: DollarSign, keys: ['commission_freelancer', 'commission_client', 'min_withdrawal', 'max_withdrawal'] },
  { title: 'Support', icon: Bell, keys: ['support_email'] },
  { title: 'Limits', icon: Shield, keys: ['max_proposals_per_job'] },
];

export function AdminSettingsPage() {
  const { hasPermission } = useAdmin();
  const [settings, setSettings] = useState<Record<string, string>>({});
  const [original, setOriginal] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    setLoading(true);
    const { data } = await supabase.from('site_settings').select('*');
    const map: Record<string, string> = {};
    (data as unknown as SiteSetting[] || []).forEach((s) => {
      map[s.key] = s.value;
    });
    setSettings(map);
    setOriginal(map);
    setLoading(false);
  };

  const handleSave = async () => {
    setSaving(true);
    const updates = Object.entries(settings).filter(([key, value]) => value !== original[key]);
    for (const [key, value] of updates) {
      await supabase
        .from('site_settings')
        .update({ value, updated_at: new Date().toISOString() })
        .eq('key', key);
    }
    setSaving(false);
    setSaved(true);
    setOriginal({ ...settings });
    setTimeout(() => setSaved(false), 3000);
  };

  const handleReset = () => {
    setSettings({ ...original });
  };

  const hasChanges = JSON.stringify(settings) !== JSON.stringify(original);

  if (!hasPermission('manage_settings')) {
    return (
      <AdminLayout activeSection="settings">
        <AdminEmptyState icon={Settings} title="Access Denied" message="You do not have permission to manage settings." />
      </AdminLayout>
    );
  }

  const renderInput = (key: string) => {
    const value = settings[key] || '';
    const isBoolean = value === 'true' || value === 'false';

    if (isBoolean) {
      return (
        <button
          onClick={() => setSettings({ ...settings, [key]: value === 'true' ? 'false' : 'true' })}
          className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
            value === 'true' ? 'bg-brand-600' : 'bg-slate-300 dark:bg-brand-700'
          }`}
        >
          <span
            className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
              value === 'true' ? 'translate-x-6' : 'translate-x-1'
            }`}
          />
        </button>
      );
    }

    return (
      <input
        type="text"
        value={value}
        onChange={(e) => setSettings({ ...settings, [key]: e.target.value })}
        className="input"
      />
    );
  };

  const formatLabel = (key: string) => {
    return key.split('_').map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
  };

  return (
    <AdminLayout activeSection="settings">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="font-display text-xl font-bold text-brand-950 dark:text-white">Website Settings</h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-brand-300">
            Configure platform-wide settings and preferences.
          </p>
        </div>
        {hasChanges && (
          <div className="flex gap-2">
            <AdminButton variant="secondary" size="sm" onClick={handleReset}>
              <RotateCcw size={14} /> Reset
            </AdminButton>
            <AdminButton variant="primary" size="sm" onClick={handleSave} disabled={saving}>
              <Save size={14} /> {saving ? 'Saving...' : 'Save Changes'}
            </AdminButton>
          </div>
        )}
      </div>

      {loading ? (
        <AdminLoading />
      ) : (
        <>
          {saved && (
            <div className="mb-4 flex items-center gap-2 rounded-xl bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300">
              <CheckCircle2 size={18} />
              Settings saved successfully!
            </div>
          )}

          <div className="grid gap-6 lg:grid-cols-2">
            {settingGroups.map((group) => (
              <AdminCard key={group.title} title={group.title}>
                <div className="p-5 space-y-4">
                  {group.keys.map((key) => (
                    <div key={key} className="flex items-center justify-between gap-4">
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-brand-950 dark:text-white">
                          {formatLabel(key)}
                        </p>
                        <p className="text-xs text-slate-400">
                          {settings[key] === 'true' ? 'Enabled' : settings[key] === 'false' ? 'Disabled' : `Current: ${settings[key] || 'Not set'}`}
                        </p>
                      </div>
                      <div className="shrink-0">
                        {renderInput(key)}
                      </div>
                    </div>
                  ))}
                </div>
              </AdminCard>
            ))}
          </div>

          {/* Danger zone */}
          <AdminCard className="mt-6 border-red-200 dark:border-red-900/40">
            <div className="p-5">
              <div className="flex items-center gap-2">
                <Shield size={18} className="text-red-600" />
                <h3 className="font-semibold text-red-600">Danger Zone</h3>
              </div>
              <p className="mt-2 text-sm text-slate-500 dark:text-brand-300">
                These actions are irreversible. Proceed with caution.
              </p>
              <div className="mt-4 space-y-3">
                <div className="flex items-center justify-between rounded-xl border border-red-200 p-4 dark:border-red-900/40">
                  <div>
                    <p className="text-sm font-medium text-brand-950 dark:text-white">Enable Maintenance Mode</p>
                    <p className="text-xs text-slate-400">This will make the platform inaccessible to users.</p>
                  </div>
                  <AdminButton
                    variant={settings['maintenance_mode'] === 'true' ? 'danger' : 'secondary'}
                    size="sm"
                    onClick={() => setSettings({ ...settings, maintenance_mode: settings['maintenance_mode'] === 'true' ? 'false' : 'true' })}
                  >
                    {settings['maintenance_mode'] === 'true' ? 'Disable' : 'Enable'}
                  </AdminButton>
                </div>
                <div className="flex items-center justify-between rounded-xl border border-red-200 p-4 dark:border-red-900/40">
                  <div>
                    <p className="text-sm font-medium text-brand-950 dark:text-white">Disable New Signups</p>
                    <p className="text-xs text-slate-400">Prevent new users from creating accounts.</p>
                  </div>
                  <AdminButton
                    variant={settings['signup_enabled'] === 'false' ? 'danger' : 'secondary'}
                    size="sm"
                    onClick={() => setSettings({ ...settings, signup_enabled: settings['signup_enabled'] === 'true' ? 'false' : 'true' })}
                  >
                    {settings['signup_enabled'] === 'false' ? 'Enable Signups' : 'Disable Signups'}
                  </AdminButton>
                </div>
              </div>
              {hasChanges && (
                <div className="mt-4">
                  <AdminBadge variant="warning">Unsaved changes — click Save Changes to apply</AdminBadge>
                </div>
              )}
            </div>
          </AdminCard>
        </>
      )}
    </AdminLayout>
  );
}
