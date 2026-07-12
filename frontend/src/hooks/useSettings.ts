import type { Settings } from '../data/types';
import { useLocalStorageState } from './useLocalStorageState';

const defaultSettings: Settings = {
  host: 'http://localhost:11434',
  ollamaStatus: 'connected',
  chatModel: 'qwen3:8b',
  temperature: 0.4,
  tone: 'Professional',
  neverFabricate: true,
  requireApproval: true,
  profileName: 'Alex Rivera',
  profileEmail: 'alex.rivera@example.com',
};

export function useSettings() {
  const [settings, setSettings] = useLocalStorageState<Settings>('jobflow.settings', defaultSettings);

  const updateSettings = (patch: Partial<Settings>) => {
    setSettings((current) => ({ ...current, ...patch }));
  };

  return { settings, updateSettings };
}
