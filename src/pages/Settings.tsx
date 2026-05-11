import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Settings as SettingsIcon, Copy, Check, Trash2 } from 'lucide-react';
import { Card, Input } from '../components/ui/Form';
import { Button } from '../components/ui/Button';
import { useAppStore } from '../store/appStore';
import { copyToClipboard, validateAPIKey } from '../utils/helpers';

export const Settings: React.FC = () => {
  const apiKey = useAppStore((state) => state.apiKey);
  const setApiKey = useAppStore((state) => state.setApiKey);
  const clearAllData = useAppStore((state) => state.clearAllData);
  const theme = useAppStore((state) => state.theme);
  const setTheme = useAppStore((state) => state.setTheme);

  const [tempApiKey, setTempApiKey] = useState(apiKey);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSaveApiKey = () => {
    if (!validateAPIKey(tempApiKey)) {
      setError('Please enter a valid API key');
      return;
    }
    setApiKey(tempApiKey);
    setError('');
    setSuccess('API key saved successfully!');
    setTimeout(() => setSuccess(''), 3000);
  };

  const handleCopyApiKey = async () => {
    if (await copyToClipboard(apiKey)) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleClearData = () => {
    if (window.confirm('Are you sure you want to clear all data? This cannot be undone.')) {
      clearAllData();
      setSuccess('All data cleared!');
      setTimeout(() => setSuccess(''), 3000);
    }
  };

  return (
    <div className="p-8 max-w-2xl mx-auto">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <div className="flex items-center gap-3 mb-8">
          <SettingsIcon size={32} className="text-accent" />
          <h1 className="text-4xl font-bold">Settings</h1>
        </div>
      </motion.div>

      <motion.div className="space-y-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}>
        <Card>
          <h2 className="text-2xl font-semibold mb-4">API Configuration</h2>
          <p className="text-muted mb-4">Enter your Gemini API key to use the AI tools</p>

          <div className="space-y-4">
            <Input
              label="API Key"
              type="password"
              placeholder="Enter your Gemini API key"
              value={tempApiKey}
              onChange={(e) => {
                setTempApiKey(e.target.value);
                setError('');
              }}
            />

            <div className="flex gap-3">
              <Button onClick={handleSaveApiKey} variant="primary" size="md" className="flex-1">
                Save API Key
              </Button>
              {apiKey && (
                <Button onClick={handleCopyApiKey} variant="secondary" size="md">
                  {copied ? <Check size={20} /> : <Copy size={20} />}
                  {copied ? 'Copied' : 'Copy'}
                </Button>
              )}
            </div>

            {error && <p className="text-red-400 text-sm">{error}</p>}
            {success && <p className="text-green-400 text-sm">{success}</p>}
            {apiKey && (
              <div className="p-3 bg-green-500/10 border border-green-500/30 rounded-lg">
                <p className="text-green-400 text-sm font-medium">✓ API Key is configured</p>
              </div>
            )}
          </div>
        </Card>

        <Card>
          <h2 className="text-2xl font-semibold mb-4">Appearance</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-3">Theme</label>
              <div className="flex gap-3">
                <Button
                  variant={theme === 'dark' ? 'primary' : 'secondary'}
                  size="md"
                  onClick={() => setTheme('dark')}
                >
                  Dark
                </Button>
                <Button
                  variant={theme === 'light' ? 'primary' : 'secondary'}
                  size="md"
                  onClick={() => setTheme('light')}
                >
                  Light
                </Button>
              </div>
            </div>
          </div>
        </Card>

        <Card>
          <h2 className="text-2xl font-semibold mb-4">Data Management</h2>
          <p className="text-muted mb-4">Manage your stored data</p>

          <Button
            variant="outline"
            size="md"
            className="text-red-400 border-red-400/50 hover:bg-red-500/10"
            onClick={handleClearData}
          >
            <Trash2 size={20} />
            Clear All Data
          </Button>
          <p className="text-muted text-sm mt-2">This will delete all stored chats and settings</p>
        </Card>

        <Card>
          <h2 className="text-2xl font-semibold mb-4">About</h2>
          <div className="space-y-2 text-muted">
            <p>AI DevHub v1.0.0</p>
            <p>Powered by Gemini AI</p>
            <p>Built with React + Vite</p>
          </div>
        </Card>
      </motion.div>
    </div>
  );
};
