// ── COMPONENT: TOP BAR ───────────────────────────────────────────────────────
'use client';

import { useState, useRef, useEffect } from 'react';

// ── TYPES ─────────────────────────────────────────────────────────────────────
interface TopBarProps {
  title?: string;
  subtitle?: string;
  onSearch?: (q: string) => void;
}

// ── COMPONENT ─────────────────────────────────────────────────────────────────
export default function TopBar({ title = 'Анализ стартапа', subtitle, onSearch }: TopBarProps) {
  const [query, setQuery] = useState('');
  const [focused, setFocused] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const [history, setHistory] = useState<any[]>([]);
  const [recentSearches, setRecentSearches] = useState<string[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Load analysis history from localStorage
  useEffect(() => {
    const loadHistory = () => {
      try {
        const saved = localStorage.getItem('analysisHistory');
        if (saved) setHistory(JSON.parse(saved));
        const searches = localStorage.getItem('recentSearches');
        if (searches) setRecentSearches(JSON.parse(searches).slice(0, 4));
      } catch {}
    };
    loadHistory();
    window.addEventListener('analysisSaved', loadHistory);
    return () => window.removeEventListener('analysisSaved', loadHistory);
  }, []);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (
        dropdownRef.current && !dropdownRef.current.contains(e.target as Node) &&
        inputRef.current && !inputRef.current.contains(e.target as Node)
      ) {
        setShowDropdown(false);
        setFocused(false);
      }
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (e.key === '/' && document.activeElement?.tagName !== 'INPUT' && document.activeElement?.tagName !== 'TEXTAREA') {
        e.preventDefault();
        inputRef.current?.focus();
      }
      if (e.key === 'Escape') {
        setShowDropdown(false);
        setFocused(false);
        inputRef.current?.blur();
      }
    }
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  // Filter history by query
  const filteredResults = query.trim().length > 0
    ? history.filter(item => {
        const text = [
          item.ideaPreview,
          item.input?.ideaDescription,
          item.input?.targetAudience,
          item.input?.problemStatement,
          item.summary,
        ].filter(Boolean).join(' ').toLowerCase();
        return text.includes(query.toLowerCase());
      }).slice(0, 6)
    : [];

  function handleFocus() {
    setFocused(true);
    setShowDropdown(true);
  }

  function saveRecentSearch(text: string) {
    try {
      const current: string[] = JSON.parse(localStorage.getItem('recentSearches') || '[]');
      const updated = [text, ...current.filter(s => s !== text)].slice(0, 4);
      localStorage.setItem('recentSearches', JSON.stringify(updated));
      setRecentSearches(updated);
    } catch {}
  }

  function handleSelect(text: string) {
    setQuery(text);
    setShowDropdown(false);
    setFocused(false);
    inputRef.current?.blur();
    saveRecentSearch(text);
    onSearch?.(text);
  }

  function handleOpenAnalysis(item: any) {
    saveRecentSearch(item.ideaPreview || item.input?.ideaDescription?.slice(0, 40) || 'Анализ');
    window.dispatchEvent(new CustomEvent('loadAnalysis', { detail: item }));
    window.dispatchEvent(new Event('switchToAnalyzeTab'));
    setShowDropdown(false);
    setFocused(false);
    setQuery('');
  }

  const verdictColor: Record<string, string> = {
    STRONG_INTEREST: '#30d158',
    CONSIDER: '#ff9f0a',
    DECLINE: '#ff453a',
    PASS: '#8b8b9d',
  };

  return (
    <div style={{
      height: 64,
      background: 'rgba(9,9,11,0.8)',
      backdropFilter: 'blur(24px)',
      WebkitBackdropFilter: 'blur(24px)',
      borderBottom: '1px solid #272732',
      display: 'flex',
      alignItems: 'center',
      padding: '0 24px',
      gap: 16,
      position: 'sticky',
      top: 0,
      zIndex: 50,
      flexShrink: 0,
    }}>
      {/* Title group */}
      <div style={{ flex: '0 0 auto' }}>
        <h1 style={{ fontSize: 15, fontWeight: 700, color: '#ededee', letterSpacing: '-0.3px', margin: 0, lineHeight: 1 }}>
          {title}
        </h1>
        {subtitle && <p style={{ fontSize: 11, color: '#8b8b9d', margin: 0, marginTop: 2 }}>{subtitle}</p>}
      </div>

      <div style={{ width: 1, height: 28, background: '#272732', flexShrink: 0 }} />

      {/* Search */}
      <div style={{ flex: 1, maxWidth: 480, position: 'relative' }}>
        <div style={{
          display: 'flex', alignItems: 'center', gap: 10,
          padding: '0 14px', height: 38,
          background: focused ? 'rgba(255,255,255,0.05)' : 'rgba(255,255,255,0.03)',
          border: focused ? '1px solid rgba(59,130,246,0.4)' : '1px solid #272732',
          borderRadius: 10, transition: 'all 0.2s ease',
          boxShadow: focused ? '0 0 0 3px rgba(59,130,246,0.1)' : 'none',
        }}>
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" style={{ flexShrink: 0, color: focused ? '#60a5fa' : '#8b8b9d', transition: 'color 0.2s' }}>
            <circle cx="6" cy="6" r="4.5" stroke="currentColor" strokeWidth="1.3"/>
            <path d="M10 10L12.5 12.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
          </svg>

          <input
            ref={inputRef}
            type="text"
            placeholder="Поиск по истории анализов..."
            value={query}
            onChange={e => { setQuery(e.target.value); setShowDropdown(true); }}
            onFocus={handleFocus}
            style={{ flex: 1, background: 'transparent', border: 'none', outline: 'none', fontSize: 13, color: '#ededee' }}
          />

          {!focused && !query && (
            <div style={{
              fontSize: 11, color: '#8b8b9d', padding: '2px 6px', borderRadius: 5,
              background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.08)',
              fontFamily: 'monospace', flexShrink: 0,
            }}>/</div>
          )}

          {query && (
            <button onClick={() => { setQuery(''); onSearch?.(''); }} style={{
              width: 16, height: 16, borderRadius: '50%', background: 'rgba(255,255,255,0.1)',
              border: 'none', cursor: 'pointer', color: '#8b8b9d',
              display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, flexShrink: 0,
            }}>✕</button>
          )}
        </div>

        {/* Dropdown */}
        {showDropdown && (
          <div ref={dropdownRef} style={{
            position: 'absolute', top: 'calc(100% + 8px)', left: 0, right: 0,
            background: '#18181f', border: '1px solid #272732', borderRadius: 12,
            overflow: 'hidden', boxShadow: '0 8px 32px -8px rgba(0,0,0,0.6)', zIndex: 100,
          }}>
            {/* Search results */}
            {query && filteredResults.length > 0 && (
              <>
                <div style={{ padding: '10px 14px 6px', fontSize: 10, color: '#8b8b9d', fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                  Результаты · {filteredResults.length}
                </div>
                {filteredResults.map((item, i) => {
                  const name = item.ideaPreview || item.input?.ideaDescription?.slice(0, 50) || 'Анализ';
                  const score = item.finalScore ?? 0;
                  const sc = score >= 70 ? '#30d158' : score >= 45 ? '#ff9f0a' : '#ff453a';
                  const vc = verdictColor[item.investmentVerdict] || '#8b8b9d';
                  return (
                    <button key={i} onClick={() => handleOpenAnalysis(item)} style={{
                      width: '100%', display: 'flex', alignItems: 'center', gap: 10,
                      padding: '10px 14px', background: 'transparent', border: 'none',
                      cursor: 'pointer', textAlign: 'left', transition: 'background 0.15s',
                    }}
                      onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.04)'; }}
                      onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'transparent'; }}
                    >
                      <div style={{
                        width: 32, height: 32, borderRadius: 8, flexShrink: 0,
                        background: 'rgba(255,255,255,0.06)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14,
                      }}>✦</div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontSize: 13, color: '#ededee', fontWeight: 500, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{name}</div>
                        {item.input?.targetAudience && (
                          <div style={{ fontSize: 11, color: '#52525e', marginTop: 1 }}>{item.input.targetAudience.slice(0, 40)}</div>
                        )}
                      </div>
                      <span style={{ fontSize: 13, fontWeight: 800, color: sc, flexShrink: 0 }}>{score}</span>
                      {item.investmentVerdict && (
                        <span style={{ fontSize: 9, fontWeight: 600, padding: '2px 6px', borderRadius: 5, background: `${vc}15`, color: vc, flexShrink: 0, whiteSpace: 'nowrap' }}>
                          {item.investmentVerdict === 'STRONG_INTEREST' ? '🚀' : item.investmentVerdict === 'CONSIDER' ? '🔍' : item.investmentVerdict === 'DECLINE' ? '✗' : '·'}
                        </span>
                      )}
                    </button>
                  );
                })}
              </>
            )}

            {/* No results */}
            {query && filteredResults.length === 0 && (
              <div style={{ padding: '20px 14px', textAlign: 'center', fontSize: 13, color: '#52525e' }}>
                Ничего не найдено по «{query}»
              </div>
            )}

            {/* Recent searches (when no query) */}
            {!query && recentSearches.length > 0 && (
              <>
                <div style={{ padding: '10px 14px 6px', fontSize: 10, color: '#8b8b9d', fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                  Недавние поиски
                </div>
                {recentSearches.map(r => (
                  <button key={r} onClick={() => { setQuery(r); }} style={{
                    width: '100%', display: 'flex', alignItems: 'center', gap: 10,
                    padding: '9px 14px', background: 'transparent', border: 'none',
                    color: '#ededee', cursor: 'pointer', textAlign: 'left', fontSize: 13,
                    transition: 'background 0.15s',
                  }}
                    onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.04)'; }}
                    onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'transparent'; }}
                  >
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" style={{ color: '#8b8b9d', flexShrink: 0 }}>
                      <circle cx="6" cy="6" r="5" stroke="currentColor" strokeWidth="1.2"/>
                      <path d="M6 4V6.5L7.5 8" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
                    </svg>
                    {r}
                  </button>
                ))}
                <div style={{ height: 1, background: '#272732', margin: '4px 0' }} />
              </>
            )}

            {/* All analyses (when no query) */}
            {!query && history.length > 0 && (
              <>
                <div style={{ padding: '10px 14px 6px', fontSize: 10, color: '#8b8b9d', fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                  Все анализы · {history.length}
                </div>
                {history.slice(0, 5).map((item, i) => {
                  const name = item.ideaPreview || item.input?.ideaDescription?.slice(0, 50) || 'Анализ';
                  const score = item.finalScore ?? 0;
                  const sc = score >= 70 ? '#30d158' : score >= 45 ? '#ff9f0a' : '#ff453a';
                  return (
                    <button key={i} onClick={() => handleOpenAnalysis(item)} style={{
                      width: '100%', display: 'flex', alignItems: 'center', gap: 10,
                      padding: '9px 14px', background: 'transparent', border: 'none',
                      cursor: 'pointer', textAlign: 'left', transition: 'background 0.15s',
                    }}
                      onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.04)'; }}
                      onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'transparent'; }}
                    >
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" style={{ color: '#8b8b9d', flexShrink: 0 }}>
                        <circle cx="6" cy="6" r="5" stroke="currentColor" strokeWidth="1.2"/>
                        <path d="M6 2L8.5 6L6 10" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                      <span style={{ fontSize: 13, color: '#ededee', flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{name}</span>
                      <span style={{ fontSize: 12, fontWeight: 700, color: sc, flexShrink: 0 }}>{score}</span>
                    </button>
                  );
                })}
                {history.length > 5 && (
                  <div style={{ padding: '8px 14px', fontSize: 11, color: '#52525e', textAlign: 'center' }}>
                    +{history.length - 5} анализов · откройте «История» для полного списка
                  </div>
                )}
              </>
            )}

            {/* Empty state */}
            {!query && history.length === 0 && (
              <div style={{ padding: '20px 14px', textAlign: 'center', fontSize: 13, color: '#52525e' }}>
                История анализов пуста
              </div>
            )}

            <div style={{ padding: '8px 14px', borderTop: '1px solid #272732', display: 'flex', gap: 12 }}>
              <span style={{ fontSize: 10, color: '#8b8b9d' }}><kbd style={{ fontFamily: 'monospace', fontSize: 10 }}>↵</kbd> Открыть</span>
              <span style={{ fontSize: 10, color: '#8b8b9d' }}><kbd style={{ fontFamily: 'monospace', fontSize: 10 }}>Esc</kbd> Закрыть</span>
              <span style={{ fontSize: 10, color: '#8b8b9d' }}><kbd style={{ fontFamily: 'monospace', fontSize: 10 }}>/</kbd> Поиск</span>
            </div>
          </div>
        )}
      </div>

      {/* Right actions */}
      <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 8 }}>
        <button style={{
          width: 36, height: 36, borderRadius: 10,
          background: 'rgba(255,255,255,0.03)', border: '1px solid #272732',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          cursor: 'pointer', color: '#8b8b9d', position: 'relative', transition: 'all 0.15s',
        }}
          onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.06)'; (e.currentTarget as HTMLElement).style.color = '#ededee'; }}
          onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.03)'; (e.currentTarget as HTMLElement).style.color = '#8b8b9d'; }}
        >
          <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
            <path d="M7.5 2C9.985 2 12 4.015 12 6.5v3.5l1 1H2l1-1V6.5C3 4.015 5.015 2 7.5 2Z" stroke="currentColor" strokeWidth="1.3"/>
            <path d="M6 11.5C6 12.33 6.67 13 7.5 13s1.5-.67 1.5-1.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
          </svg>
          {history.length > 0 && (
            <div style={{
              position: 'absolute', top: 7, right: 7,
              width: 6, height: 6, borderRadius: '50%',
              background: '#3b82f6', border: '1.5px solid #09090b',
            }} />
          )}
        </button>

        <div style={{
          width: 36, height: 36, borderRadius: 10,
          background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 13, fontWeight: 700, color: 'white', cursor: 'pointer',
        }}>АС</div>
      </div>
    </div>
  );
}