import { NavLink } from 'react-router-dom';
import { useSettings } from '../hooks/useSettings';

const navItems = [
  {
    to: '/',
    label: 'Dashboard',
    icon: (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none">
        <rect x="3" y="3" width="7.5" height="7.5" rx="1.5" fill="currentColor" />
        <rect x="13.5" y="3" width="7.5" height="7.5" rx="1.5" fill="currentColor" opacity="0.55" />
        <rect x="3" y="13.5" width="7.5" height="7.5" rx="1.5" fill="currentColor" opacity="0.55" />
        <rect x="13.5" y="13.5" width="7.5" height="7.5" rx="1.5" fill="currentColor" />
      </svg>
    ),
  },
  {
    to: '/explorer',
    label: 'Job Explorer',
    icon: (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
        <circle cx="10.5" cy="10.5" r="6.5" />
        <line x1="20" y1="20" x2="15.5" y2="15.5" />
      </svg>
    ),
  },
  {
    to: '/applications',
    label: 'Applications',
    icon: (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
        <line x1="4" y1="6" x2="20" y2="6" />
        <line x1="4" y1="12" x2="20" y2="12" />
        <line x1="4" y1="18" x2="14" y2="18" />
      </svg>
    ),
  },
  {
    to: '/resumes',
    label: 'Resume Manager',
    icon: (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinejoin="round">
        <path d="M6 2.5h8l5 5v14H6z" />
        <path d="M14 2.5v5h5" />
      </svg>
    ),
  },
  {
    to: '/analytics',
    label: 'Analytics',
    icon: (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none">
        <rect x="4" y="12" width="4" height="9" rx="1" fill="currentColor" opacity="0.6" />
        <rect x="10" y="6" width="4" height="15" rx="1" fill="currentColor" />
        <rect x="16" y="9" width="4" height="12" rx="1" fill="currentColor" opacity="0.8" />
      </svg>
    ),
  },
  {
    to: '/settings',
    label: 'Settings',
    icon: (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="8.5" />
        <circle cx="12" cy="12" r="3" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
];

export function Sidebar() {
  const { settings } = useSettings();
  const initials = settings.profileName
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="flex w-58 shrink-0 flex-col border-r border-border bg-[#121118] p-3.5">
      <div className="flex items-center gap-2.5 px-2 pb-5.5 pt-1.5">
        <svg width="20" height="20" viewBox="0 0 24 24" className="shrink-0 text-accent">
          <path fill="currentColor" d="M12 1L14.3 9.2L22.5 11.5L14.3 13.8L12 22L9.7 13.8L1.5 11.5L9.7 9.2Z" />
        </svg>
        <div className="text-[16.5px] font-extrabold tracking-tight">
          JobFlow <span className="text-accent">AI</span>
        </div>
      </div>

      <nav className="flex flex-col gap-0.5">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/'}
            className={({ isActive }) =>
              `flex w-full items-center gap-2.5 rounded-[9px] px-2.5 py-2.5 text-left text-[13.5px] transition-colors hover:bg-surface-2 ${
                isActive ? 'bg-surface-2 font-semibold text-text' : 'font-medium text-muted'
              }`
            }
          >
            {item.icon}
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="flex-1" />

      <NavLink
        to="/settings"
        className="flex items-center gap-2.5 rounded-[10px] px-2 py-2.5 text-left transition-colors hover:bg-surface-2"
      >
        <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent text-xs font-bold text-white">
          {initials || 'U'}
        </div>
        <div className="min-w-0">
          <div className="truncate text-[12.5px] font-semibold text-text">{settings.profileName}</div>
          <div className="text-[10.5px] text-subtle">Free plan</div>
        </div>
      </NavLink>
    </div>
  );
}
