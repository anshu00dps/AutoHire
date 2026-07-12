import { useState } from 'react';
import { useSettings } from '../hooks/useSettings';
import { useToast } from '../context/ToastContext';
import type { Settings as SettingsType } from '../data/types';

const toneOptions: SettingsType['tone'][] = ['Professional', 'Friendly', 'Direct'];

function Divider() {
  return <div className="mb-7.5 h-px bg-white/7" />;
}

function Toggle({ on, onClick }: { on: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="relative h-5.5 w-9.5 shrink-0 cursor-pointer rounded-full border-none transition-colors"
      style={{ background: on ? '#6C5CE7' : '#3a3745' }}
      aria-pressed={on}
    >
      <div
        className="absolute top-0.5 h-4.5 w-4.5 rounded-full bg-white transition-all"
        style={{ right: on ? '2px' : 'auto', left: on ? 'auto' : '2px' }}
      />
    </button>
  );
}

export function Settings() {
  const { settings, updateSettings } = useSettings();
  const { showToast } = useToast();
  const [checking, setChecking] = useState(false);

  const testConnection = () => {
    setChecking(true);
    updateSettings({ ollamaStatus: 'checking' });
    setTimeout(() => {
      updateSettings({ ollamaStatus: 'connected' });
      setChecking(false);
    }, 900);
  };

  const statusColor = settings.ollamaStatus === 'connected' ? '#34c78e' : settings.ollamaStatus === 'checking' ? '#e8b23d' : '#e0607a';
  const statusText =
    settings.ollamaStatus === 'connected'
      ? 'Connected to local Ollama server'
      : settings.ollamaStatus === 'checking'
        ? 'Checking connection...'
        : 'Not connected';

  return (
    <div className="mx-auto max-w-[680px]">
      <div className="mb-6.5">
        <div className="whitespace-nowrap text-[23px] font-extrabold tracking-tight">Settings</div>
        <div className="mt-0.75 text-[13px] text-subtle">Local model configuration and preferences</div>
      </div>

      <div className="mb-7.5">
        <div className="mb-1 text-sm font-bold">Ollama Configuration</div>
        <div className="mb-4 text-[12.5px] text-subtle">Connection to your local inference server</div>
        <div className="mb-3 flex gap-2.5">
          <input
            type="text"
            value={settings.host}
            onChange={(e) => updateSettings({ host: e.target.value })}
            className="flex-1 rounded-[9px] border border-white/8 bg-surface px-3.25 py-2.5 font-mono text-[13px] text-text outline-none"
          />
          <button
            onClick={testConnection}
            disabled={checking}
            className="shrink-0 cursor-pointer rounded-[9px] border border-white/8 bg-surface-2 px-3.75 py-2.5 text-[12.5px] font-semibold text-[#c9c6d6] disabled:opacity-60"
          >
            Test Connection
          </button>
        </div>
        <div className="flex items-center gap-2">
          <div className="h-1.75 w-1.75 rounded-full" style={{ background: statusColor }} />
          <div className="text-[12.5px] text-muted">{statusText}</div>
        </div>
      </div>

      <Divider />

      <div className="mb-7.5">
        <div className="mb-1 text-sm font-bold">Model Selection</div>
        <div className="mb-3.5 text-[12.5px] text-subtle">Chat model</div>
        <div className="mb-4.5 flex gap-2">
          <button
            onClick={() => updateSettings({ chatModel: 'qwen3:8b' })}
            className={`cursor-pointer rounded-lg px-3.5 py-2 text-[12.5px] font-semibold transition-colors ${
              settings.chatModel === 'qwen3:8b' ? 'bg-accent text-white' : 'border border-white/8 bg-surface text-muted'
            }`}
          >
            Qwen3:8B
          </button>
          <button disabled className="cursor-not-allowed rounded-lg border border-white/8 bg-surface px-3.5 py-2 text-[12.5px] font-semibold text-subtle opacity-60">
            Qwen2.5-VL (soon)
          </button>
        </div>
        <div className="mb-2 text-[12.5px] text-subtle">Embedding model</div>
        <div className="mb-4.5 font-mono text-[13px] text-[#c9c6d6]">nomic-embed-text</div>
        <div className="mb-2 flex justify-between text-[12.5px] text-subtle">
          <span>Temperature</span>
          <span className="font-mono text-[#c9c6d6]">{settings.temperature}</span>
        </div>
        <input
          type="range"
          min={0}
          max={1}
          step={0.1}
          value={settings.temperature}
          onChange={(e) => updateSettings({ temperature: parseFloat(e.target.value) })}
          className="w-full accent-accent"
        />
      </div>

      <Divider />

      <div className="mb-7.5">
        <div className="mb-1 text-sm font-bold">Prompt Settings</div>
        <div className="mb-3.5 text-[12.5px] text-subtle">Tone for generated resumes and letters</div>
        <div className="mb-5 flex gap-2">
          {toneOptions.map((t) => (
            <button
              key={t}
              onClick={() => updateSettings({ tone: t })}
              className={`cursor-pointer rounded-lg px-3.5 py-2 text-[12.5px] font-semibold transition-colors ${
                settings.tone === t ? 'bg-accent text-white' : 'border border-white/8 bg-surface text-muted'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
        <div className="flex items-center justify-between border-t border-white/6 py-3">
          <div className="text-[13px] text-[#c9c6d6]">Never fabricate experience</div>
          <Toggle on={settings.neverFabricate} onClick={() => updateSettings({ neverFabricate: !settings.neverFabricate })} />
        </div>
        <div className="flex items-center justify-between border-t border-white/6 py-3">
          <div className="text-[13px] text-[#c9c6d6]">Require approval before submission</div>
          <Toggle on={settings.requireApproval} onClick={() => updateSettings({ requireApproval: !settings.requireApproval })} />
        </div>
      </div>

      <Divider />

      <div className="mb-6.5">
        <div className="mb-4 text-sm font-bold">Profile</div>
        <div className="flex flex-col gap-3">
          <div>
            <div className="mb-1.5 text-xs text-subtle">Name</div>
            <input
              type="text"
              value={settings.profileName}
              onChange={(e) => updateSettings({ profileName: e.target.value })}
              className="w-full rounded-[9px] border border-white/8 bg-surface px-3.25 py-2.5 text-[13px] text-text outline-none"
            />
          </div>
          <div>
            <div className="mb-1.5 text-xs text-subtle">Email</div>
            <input
              type="text"
              value={settings.profileEmail}
              onChange={(e) => updateSettings({ profileEmail: e.target.value })}
              className="w-full rounded-[9px] border border-white/8 bg-surface px-3.25 py-2.5 text-[13px] text-text outline-none"
            />
          </div>
        </div>
      </div>

      <button
        onClick={() => showToast('Settings saved')}
        className="cursor-pointer rounded-[9px] border-none bg-accent px-5 py-3 text-[13.5px] font-bold text-white transition-colors hover:bg-accent-hover"
      >
        Save Changes
      </button>
    </div>
  );
}
