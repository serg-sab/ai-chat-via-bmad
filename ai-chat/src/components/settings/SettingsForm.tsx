'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Sun, Moon, Monitor, Trash2 } from 'lucide-react';
import { MODELS } from '@/config/constants';

interface SettingsFormProps {
  user: {
    id: string;
    name?: string | null;
    email?: string | null;
  };
}

type Theme = 'light' | 'dark' | 'system';

export function SettingsForm({ user }: SettingsFormProps) {
  const [theme, setTheme] = useState<Theme>('system');
  const [defaultModel, setDefaultModel] = useState<string>(MODELS[0].id);
  const [dataSharing, setDataSharing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const handleThemeChange = (newTheme: Theme) => {
    setTheme(newTheme);
    // Apply theme to document
    document.documentElement.classList.remove('light', 'dark');
    if (newTheme !== 'system') {
      document.documentElement.classList.add(newTheme);
    }
  };

  const handleSave = async () => {
    setIsSaving(true);
    // TODO: Save to database in Epic 3
    await new Promise((resolve) => setTimeout(resolve, 500));
    setIsSaving(false);
  };

  const handleDeleteAccount = async () => {
    // TODO: Implement account deletion API
    console.log('Account deletion requested');
    setShowDeleteConfirm(false);
  };

  return (
    <div className="space-y-8">
      {/* Theme Section */}
      <section className="space-y-4">
        <h2 className="text-lg font-semibold text-foreground">Appearance</h2>
        <div className="flex gap-2">
          <Button
            variant={theme === 'light' ? 'primary' : 'secondary'}
            onClick={() => handleThemeChange('light')}
            className="flex-1"
          >
            <Sun className="h-4 w-4 mr-2" />
            Light
          </Button>
          <Button
            variant={theme === 'dark' ? 'primary' : 'secondary'}
            onClick={() => handleThemeChange('dark')}
            className="flex-1"
          >
            <Moon className="h-4 w-4 mr-2" />
            Dark
          </Button>
          <Button
            variant={theme === 'system' ? 'primary' : 'secondary'}
            onClick={() => handleThemeChange('system')}
            className="flex-1"
          >
            <Monitor className="h-4 w-4 mr-2" />
            System
          </Button>
        </div>
      </section>

      {/* Model Selection */}
      <section className="space-y-4">
        <h2 className="text-lg font-semibold text-foreground">Default Model</h2>
        <select
          value={defaultModel}
          onChange={(e) => setDefaultModel(e.target.value)}
          className="w-full rounded-lg border border-border bg-background px-4 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
        >
          {MODELS.map((model) => (
            <option key={model.id} value={model.id}>
              {model.name}
            </option>
          ))}
        </select>
        <p className="text-sm text-muted-foreground">
          This model will be used for new conversations.
        </p>
      </section>

      {/* Data Sharing */}
      <section className="space-y-4">
        <h2 className="text-lg font-semibold text-foreground">Privacy</h2>
        <label className="flex items-center gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={dataSharing}
            onChange={(e) => setDataSharing(e.target.checked)}
            className="h-5 w-5 rounded border-border bg-background text-primary focus:ring-primary"
          />
          <div>
            <p className="text-foreground">Help improve the model</p>
            <p className="text-sm text-muted-foreground">
              Allow your conversations to be used for model improvement (anonymized).
            </p>
          </div>
        </label>
      </section>

      {/* Save Button */}
      <Button onClick={handleSave} disabled={isSaving} className="w-full">
        {isSaving ? 'Saving...' : 'Save Changes'}
      </Button>

      {/* Danger Zone */}
      <section className="space-y-4 border-t border-border pt-8">
        <h2 className="text-lg font-semibold text-destructive">Danger Zone</h2>
        {!showDeleteConfirm ? (
          <Button
            variant="destructive"
            onClick={() => setShowDeleteConfirm(true)}
            className="w-full"
          >
            <Trash2 className="h-4 w-4 mr-2" />
            Delete Account
          </Button>
        ) : (
          <div className="space-y-4 rounded-lg border border-destructive/50 bg-destructive/10 p-4">
            <p className="text-sm text-foreground">
              Are you sure you want to delete your account? This action cannot be undone.
              All your conversations and data will be permanently deleted.
            </p>
            <div className="flex gap-2">
              <Button
                variant="secondary"
                onClick={() => setShowDeleteConfirm(false)}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button
                variant="destructive"
                onClick={handleDeleteAccount}
                className="flex-1"
              >
                Yes, Delete My Account
              </Button>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
