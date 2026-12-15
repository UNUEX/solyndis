// ── COMPONENT: SIDEBAR ───────────────────────────────────────────────────────
'use client';

import { useState } from 'react';

// ── TYPES ─────────────────────────────────────────────────────────────────────
interface SidebarProps {
  activeTab?: string;
  onTabChange?: (tab: string) => void;
  userName?: string;
  userRole?: string;
}

// ── ICONS ─────────────────────────────────────────────────────────────────────
const Icons = {
  Logo: () => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <circle cx="8" cy="8" r="3" fill="currentColor" opacity="0.9"/>
      <circle cx="16" cy="8" r="3" fill="currentColor" opacity="0.6"/>
      <circle cx="8" cy="16" r="3" fill="currentColor" opacity="0.6"/>
      <circle cx="16" cy="16" r="3" fill="currentColor" opacity="0.3"/>
    </svg>
  ),
  Dashboard: () => (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
      <rect x="1.5" y="1.5" width="6" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.3"/>
      <rect x="10.5" y="1.5" width="6" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.3"/>
      <rect x="1.5" y="10.5" width="6" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.3"/>
      <rect x="10.5" y="10.5" width="6" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.3"/>
    </svg>
  ),
  Projects: () => (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
      <path d="M2 5C2 3.9 2.9 3 4 3H8L10 5H14C15.1 5 16 5.9 16 7V13C16 14.1 15.1 15 14 15H4C2.9 15 2 14.1 2 13V5Z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round"/>
    </svg>
  ),
  Calendar: () => (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
      <rect x="2" y="3" width="14" height="13" rx="2" stroke="currentColor" strokeWidth="1.3"/>
      <path d="M6 2V4M12 2V4M2 7H16" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
    </svg>
  ),
  History: () => (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
      <circle cx="9" cy="9" r="7" stroke="currentColor" strokeWidth="1.3"/>
      <path d="M9 3V9L12 12" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
      <path d="M5 4L3 6" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
    </svg>
  ),
  Settings: () => (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
      <circle cx="9" cy="9" r="2.5" stroke="currentColor" strokeWidth="1.3"/>
      <path d="M9 1.5V3M9 15V16.5M1.5 9H3M15 9H16.5M3.4 3.4L4.5 4.5M13.5 13.5L14.6 14.6M3.4 14.6L4.5 13.5M13.5 4.5L14.6 3.4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
    </svg>
  ),
};

// ── COMPONENT ─────────────────────────────────────────────────────────────────
export default function Sidebar({
  activeTab = 'dashboard',
  onTabChange,
  userName = 'Arman S.',
  userRole = 'Студент · KBTU',
}: SidebarProps) {
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);

  const NAV_MAIN = [
    { id: 'dashboard', icon: Icons.Dashboard, label: 'Дашборд' },
    { id: 'projects', icon: Icons.Projects, label: 'Проекты' },
    { id: 'calendar', icon: Icons.Calendar, label: 'Календарь' },
    { id: 'history', icon: Icons.History, label: 'История' },
  ];

  const NAV_BOTTOM = [
    { id: 'settings', icon: Icons.Settings, label: 'Настройки' },
  ];

  const iconBtn = (id: string, Icon: React.ComponentType, bottom = false) => {
    const isActive = activeTab === id;
    const isHovered = hoveredItem === id;
    return (
      <button
        key={id}
        onClick={() => onTabChange?.(id)}
        onMouseEnter={() => setHoveredItem(id)}
        onMouseLeave={() => setHoveredItem(null)}
        style={{
          width: 40,
          height: 40,
          borderRadius: 12,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          border: 'none',
          background: isActive
            ? 'rgba(139,92,246,0.25)'
            : isHovered
              ? 'rgba(255,255,255,0.06)'
              : 'transparent',
          color: isActive ? '#a78bfa' : isHovered ? '#c4c4cc' : '#52525e',
          cursor: 'pointer',
          transition: 'all 0.15s ease',
          position: 'relative',
          flexShrink: 0,
        }}
      >
        {/* Active left bar */}
        {isActive && (
          <div style={{
            position: 'absolute',
            left: -8,
            top: '50%',
            transform: 'translateY(-50%)',
            width: 3,
            height: 20,
            borderRadius: '0 3px 3px 0',
            background: '#8b5cf6',
          }} />
        )}
        <Icon />
      </button>
    );
  };

  return (
    <div
      style={{
        width: 64,
        minHeight: '100vh',
        background: '#111115',
        borderRight: '1px solid rgba(255,255,255,0.06)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        paddingTop: 16,
        paddingBottom: 16,
        gap: 4,
        flexShrink: 0,
        position: 'relative',
        zIndex: 10,
      }}
    >
      {/* Logo */}
      <div style={{
        width: 40,
        height: 40,
        borderRadius: 12,
        background: 'rgba(255,255,255,0.06)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'white',
        marginBottom: 24,
        cursor: 'pointer',
        flexShrink: 0,
      }}>
        <Icons.Logo />
      </div>

      {/* Main nav */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, flex: 1 }}>
        {NAV_MAIN.map(({ id, icon }) => iconBtn(id, icon))}
      </div>

      {/* Bottom nav */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
        {NAV_BOTTOM.map(({ id, icon }) => iconBtn(id, icon, true))}

        {/* User avatar */}
        <div
          style={{
            width: 36,
            height: 36,
            borderRadius: 10,
            background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 12,
            fontWeight: 700,
            color: 'white',
            cursor: 'pointer',
            marginTop: 8,
            flexShrink: 0,
          }}
          title={userName}
        >
          {userName.slice(0, 2).toUpperCase()}
        </div>
      </div>
    </div>
  );
}