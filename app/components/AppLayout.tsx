// ── COMPONENT: APP LAYOUT ─────────────────────────────────────────────────
'use client';

import { useEffect, useState, useCallback } from 'react';
import LandingPage from './Landingpage';
import Sidebar from './Sidebar';
import TopBar from './TopBar';
import ProjectsPage, { loadMyStartups, saveMyStartups } from './ProjectsPage';

interface AppLayoutProps {
  children: React.ReactNode;
}

export default function AppLayout({ children }: AppLayoutProps) {
  const [showLanding, setShowLanding] = useState(true);
  const [activeTab, setActiveTab] = useState('dashboard');

  useEffect(() => {
    const handleSwitchToAnalyze = () => setActiveTab('analyze');
    window.addEventListener('switchToAnalyzeTab', handleSwitchToAnalyze);
    return () => window.removeEventListener('switchToAnalyzeTab', handleSwitchToAnalyze);
  }, []);

  if (showLanding) {
    return <LandingPage onEnter={() => setShowLanding(false)} />;
  }

  return (
    <div style={{
      display: 'flex',
      minHeight: '100vh',
      background: '#0a0a0f',
      fontFamily: '"Inter", ui-sans-serif, system-ui, sans-serif',
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap');
        * { box-sizing: border-box; }
        input::placeholder, textarea::placeholder { color: rgba(245,245,247,0.22); }
        select option { background: #111; color: #f5f5f7; }
        button:disabled { pointer-events: none; }
        ::-webkit-scrollbar { width: 4px; height: 4px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.08); border-radius: 4px; }
      `}</style>

      <Sidebar
        activeTab={activeTab}
        onTabChange={setActiveTab}
        userName="Arman S."
        userRole="Студент · KBTU"
      />

      {activeTab === 'projects' && <ProjectsPanel />}

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0, overflow: 'hidden' }}>
        <TopBar
          title={
            activeTab === 'dashboard' ? 'Дашборд'
            : activeTab === 'analyze' ? 'AI-анализ стартапа'
            : activeTab === 'projects' ? 'Мои стартапы'
            : activeTab === 'calendar' ? 'Календарь'
            : activeTab === 'history' ? 'История анализов'
            : 'Solyndis'
          }
          subtitle={
            activeTab === 'dashboard' || activeTab === 'analyze' ? 'Venture Analyst · Kazakhstan' : undefined
          }
        />

        <div style={{
          flex: 1,
          overflowY: 'auto',
          padding: '28px 32px',
          maxHeight: 'calc(100vh - 64px)',
        }}>
          {activeTab === 'dashboard' && children}
          {activeTab === 'analyze' && children}
          {activeTab === 'projects' && <ProjectsPage />}
          {activeTab === 'history' && <HistoryPlaceholder />}
          {activeTab === 'calendar' && <CalendarPlaceholder />}
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// GLASSMORPHISM PROJECTS SIDEBAR (dynamic)
// ─────────────────────────────────────────────────────────────────────────────

function ProjectsPanel() {
  const [expandedBoards, setExpandedBoards] = useState<Record<string, boolean>>({
    'Активные': true, 'Pipeline': false, 'Архив': false,
  });
  const [expandedItems, setExpandedItems] = useState<Record<string, boolean>>({});
  const [activeProject, setActiveProject] = useState<string | null>(null);
  const [startups, setStartups] = useState<any[]>([]);

  const reload = useCallback(() => {
    const list = loadMyStartups();
    setStartups(list);
    if (list.length > 0 && !activeProject) setActiveProject(list[0].id?.toString());
  }, [activeProject]);

  useEffect(() => {
    reload();
    window.addEventListener('myStartupsChanged', reload);
    return () => window.removeEventListener('myStartupsChanged', reload);
  }, [reload]);

  const toggleBoard = (name: string) => setExpandedBoards(p => ({ ...p, [name]: !p[name] }));
  const toggleItem = (id: string) => setExpandedItems(p => ({ ...p, [id]: !p[id] }));

  return (
    <div style={{
      width: 252,
      minHeight: '100vh',
      background: 'rgba(11,11,18,0.92)',
      backdropFilter: 'blur(32px)',
      WebkitBackdropFilter: 'blur(32px)',
      borderRight: '1px solid rgba(255,255,255,0.06)',
      display: 'flex',
      flexDirection: 'column',
      flexShrink: 0,
      overflow: 'hidden',
      position: 'relative',
    }}>
      {/* Ambient glow blobs */}
      <div style={{
        position: 'absolute', top: -80, left: -60, width: 260, height: 260,
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(139,92,246,0.08) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute', bottom: 60, right: -50, width: 180, height: 180,
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(59,130,246,0.06) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      {/* Header */}
      <div style={{
        height: 64,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '0 18px',
        borderBottom: '1px solid rgba(255,255,255,0.05)',
        flexShrink: 0, position: 'relative',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
          <div style={{
            width: 7, height: 7, borderRadius: '50%',
            background: 'linear-gradient(135deg, #8b5cf6, #3b82f6)',
            boxShadow: '0 0 10px rgba(139,92,246,0.75)',
          }} />
          <span style={{ fontSize: 15, fontWeight: 700, color: '#ededee', letterSpacing: '-0.3px' }}>
            Проекты
          </span>
        </div>
        <span style={{
          fontSize: 10, fontWeight: 600, padding: '2px 8px', borderRadius: 20,
          background: 'rgba(139,92,246,0.15)', color: '#a78bfa',
          border: '1px solid rgba(139,92,246,0.25)',
        }}>{startups.length}</span>
      </div>

      {/* Startup avatars strip */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: 8,
        padding: '14px 14px 12px',
        overflowX: 'auto', flexShrink: 0,
      }}>
        {startups.length === 0 && (
          <span style={{ fontSize: 11, color: '#52525e', padding: '4px 0' }}>Нет добавленных стартапов</span>
        )}
        {startups.map((p, i) => (
          <div key={p.id ?? i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5, flexShrink: 0 }}>
            <div
              onClick={() => setActiveProject(p.id?.toString())}
              style={{
                width: 46, height: 46, borderRadius: 14,
                background: activeProject === p.id?.toString()
                  ? 'linear-gradient(145deg, #6d28d9, #a855f7)'
                  : 'rgba(255,255,255,0.055)',
                backdropFilter: 'blur(16px)',
                WebkitBackdropFilter: 'blur(16px)',
                border: activeProject === p.id?.toString()
                  ? '1.5px solid rgba(167,139,250,0.5)'
                  : '1.5px solid rgba(255,255,255,0.08)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 20,
                color: 'white',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                boxShadow: activeProject === p.id?.toString()
                  ? '0 4px 20px rgba(139,92,246,0.4), inset 0 1px 0 rgba(255,255,255,0.15)'
                  : 'inset 0 1px 0 rgba(255,255,255,0.06)',
              }}
            >
              {p.emoji || '✦'}
            </div>
            <span style={{ fontSize: 9.5, color: activeProject === p.id?.toString() ? '#a78bfa' : '#52525e', fontWeight: activeProject === p.id?.toString() ? 600 : 400, maxWidth: 46, textAlign: 'center', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {(p.name || p.ideaPreview || 'Проект').slice(0, 8)}
            </span>
          </div>
        ))}
      </div>

      <div style={{ height: 1, background: 'rgba(255,255,255,0.04)', margin: '2px 14px 8px' }} />
      <div style={{ padding: '2px 18px 8px' }}>
        <span style={{ fontSize: 10, color: '#52525e', fontWeight: 600, letterSpacing: '0.07em', textTransform: 'uppercase' }}>Обзор</span>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', padding: '2px 10px 16px' }}>
        {/* Active */}
        {(() => {
          const active = startups.filter((s: any) => (s.bucket ?? 'active') === 'active');
          return (
            <BoardSection
              label="Активные" badge={String(active.length)} badgeColor="#30d158"
              expanded={expandedBoards['Активные']}
              onToggle={() => toggleBoard('Активные')}
            >
              <ActiveStartupsList
                startups={active}
                activeProject={activeProject}
                expandedItems={expandedItems}
                onSelect={(id) => setActiveProject(id)}
                onToggle={(id) => toggleItem(id)}
              />
            </BoardSection>
          );
        })()}

        {/* Pipeline */}
        {(() => {
          const pipeline = startups.filter((s: any) => s.bucket === 'pipeline');
          return (
            <BoardSection
              label="Pipeline" badge={String(pipeline.length)} badgeColor="#60a5fa"
              expanded={expandedBoards['Pipeline']}
              onToggle={() => toggleBoard('Pipeline')}
            >
              <ActiveStartupsList
                startups={pipeline}
                activeProject={activeProject}
                expandedItems={expandedItems}
                onSelect={(id) => setActiveProject(id)}
                onToggle={(id) => toggleItem(id)}
              />
            </BoardSection>
          );
        })()}

        {/* Archive */}
        {(() => {
          const archive = startups.filter((s: any) => s.bucket === 'archive');
          return (
            <BoardSection
              label="Архив" badge={String(archive.length)} badgeColor="#8b8b9d"
              expanded={expandedBoards['Архив']}
              onToggle={() => toggleBoard('Архив')}
            >
              <ActiveStartupsList
                startups={archive}
                activeProject={activeProject}
                expandedItems={expandedItems}
                onSelect={(id) => setActiveProject(id)}
                onToggle={(id) => toggleItem(id)}
              />
            </BoardSection>
          );
        })()}
      </div>
    </div>
  );
}

// ── ACTIVE STARTUPS LIST (extracted to avoid key-prop warning in BoardSection) ─

function ActiveStartupsList({ startups, activeProject, expandedItems, onSelect, onToggle }: {
  startups: any[];
  activeProject: string | null;
  expandedItems: Record<string, boolean>;
  onSelect: (id: string) => void;
  onToggle: (id: string) => void;
}) {
  if (startups.length === 0) {
    return (
      <div style={{ padding: '10px 12px', fontSize: 12, color: '#52525e', textAlign: 'center' }}>
        Добавьте стартапы из истории анализов
      </div>
    );
  }
  return (
    <>
      {startups.map(p => {
        const score = p.finalScore || 0;
        const scoreColor = score >= 70 ? '#30d158' : score >= 45 ? '#ff9f0a' : '#ff453a';
        const idStr = p.id?.toString() ?? String(p.timestamp);
        return (
          <div key={idStr}>
            <TreeItem
              icon={<StartupDot color={scoreColor} />}
              label={(p.name || p.ideaPreview || 'Стартап').slice(0, 20)}
              depth={0}
              badge={String(score)}
              badgeColor={scoreColor}
              active={activeProject === idStr}
              onClick={() => onSelect(idStr)}
              expandable
              expanded={!!expandedItems[idStr]}
              onToggle={() => onToggle(idStr)}
            />
            {expandedItems[idStr] && (
              <div>
                <TreeItem key={`${idStr}-ai`} icon={<SubDot />} label="AI-анализ" depth={1} />
                <TreeItem key={`${idStr}-market`} icon={<SubDot />} label="Метрики рынка" depth={1} />
                <TreeItem key={`${idStr}-roadmap`} icon={<SubDot />} label="Roadmap" depth={1} />
              </div>
            )}
          </div>
        );
      })}
    </>
  );
}

// ── BOARD SECTION ─────────────────────────────────────────────────────────────

function BoardSection({
  label, badge, badgeColor = '#8b8b9d', expanded, onToggle, children,
}: {
  label: string; badge?: string; badgeColor?: string;
  expanded: boolean; onToggle: () => void; children?: React.ReactNode;
}) {
  return (
    <div style={{ marginBottom: 6 }}>
      <button
        onClick={onToggle}
        style={{
          display: 'flex', alignItems: 'center',
          width: '100%',
          background: 'rgba(255,255,255,0.025)',
          backdropFilter: 'blur(8px)',
          WebkitBackdropFilter: 'blur(8px)',
          border: '1px solid rgba(255,255,255,0.06)',
          borderRadius: 12, cursor: 'pointer',
          padding: '9px 12px', gap: 8,
          transition: 'all 0.15s',
        }}
        onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.05)'; }}
        onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.025)'; }}
      >
        <span style={{ fontSize: 13, fontWeight: 600, color: '#c4c4cc', flex: 1, textAlign: 'left' }}>
          {label}
        </span>
        {badge && (
          <span style={{
            fontSize: 10, fontWeight: 600, color: badgeColor,
            background: `${badgeColor}18`, border: `1px solid ${badgeColor}30`,
            padding: '2px 7px', borderRadius: 20,
          }}>{badge}</span>
        )}
        <svg width="13" height="13" viewBox="0 0 14 14" fill="none"
          style={{ color: '#52525e', transform: expanded ? 'rotate(180deg)' : 'rotate(0)', transition: 'transform 0.2s' }}>
          <path d="M3 5L7 9L11 5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>
      {expanded && children && (
        <div style={{ marginTop: 4, paddingLeft: 2 }}>{children}</div>
      )}
    </div>
  );
}

// ── TREE ITEM ─────────────────────────────────────────────────────────────────

function TreeItem({
  icon, label, depth = 0, badge, badgeColor = '#60a5fa',
  expandable, expanded, onToggle, active, onClick,
}: {
  icon: React.ReactNode; label: string; depth?: number;
  badge?: string; badgeColor?: string;
  expandable?: boolean; expanded?: boolean; onToggle?: () => void;
  active?: boolean; onClick?: () => void;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onClick={onClick || (expandable ? onToggle : undefined)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'flex', alignItems: 'center', gap: 8,
        padding: '7px 10px',
        paddingLeft: depth === 0 ? 10 : 26,
        borderRadius: 10,
        cursor: 'pointer',
        background: active
          ? 'rgba(139,92,246,0.12)'
          : hovered ? 'rgba(255,255,255,0.04)' : 'transparent',
        border: active ? '1px solid rgba(139,92,246,0.2)' : '1px solid transparent',
        backdropFilter: active ? 'blur(8px)' : 'none',
        transition: 'all 0.15s',
        position: 'relative',
      }}
    >
      {depth > 0 && (
        <div style={{
          position: 'absolute', left: 14, top: 0, bottom: 0, width: 1,
          background: 'rgba(255,255,255,0.07)',
        }} />
      )}
      <span style={{ color: active ? '#a78bfa' : '#52525e', display: 'flex', alignItems: 'center', flexShrink: 0 }}>
        {icon}
      </span>
      <span style={{ fontSize: 12.5, color: active ? '#ededee' : '#a1a1aa', flex: 1, fontWeight: active ? 600 : 400 }}>
        {label}
      </span>
      {badge && (
        <span style={{
          fontSize: 10, fontWeight: 700, color: badgeColor,
          background: `${badgeColor}18`, padding: '2px 7px',
          borderRadius: 20, minWidth: 22, textAlign: 'center',
        }}>{badge}</span>
      )}
      {expandable && (
        <svg width="11" height="11" viewBox="0 0 12 12" fill="none"
          style={{ color: '#52525e', transform: expanded ? 'rotate(90deg)' : 'rotate(0)', transition: 'transform 0.2s', flexShrink: 0 }}>
          <path d="M4 2L8 6L4 10" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      )}
    </div>
  );
}

const StartupDot = ({ color }: { color: string }) => (
  <div style={{ width: 8, height: 8, borderRadius: '50%', background: color, boxShadow: `0 0 6px ${color}80`, flexShrink: 0 }} />
);
const SubDot = () => (
  <div style={{ width: 5, height: 5, borderRadius: '50%', background: 'rgba(255,255,255,0.15)', flexShrink: 0 }} />
);

// ─────────────────────────────────────────────────────────────────────────────
// HISTORY PLACEHOLDER — с кнопкой "Добавить в проекты"
// ─────────────────────────────────────────────────────────────────────────────

// ── EMOJI PICKER ──────────────────────────────────────────────────────────────
function pickEmoji(text: string): string {
  const t = text.toLowerCase();
  if (t.includes('мед') || t.includes('health') || t.includes('врач') || t.includes('клиник')) return '🏥';
  if (t.includes('агр') || t.includes('agri') || t.includes('ферм') || t.includes('сельск')) return '🌱';
  if (t.includes('edu') || t.includes('учеб') || t.includes('школ') || t.includes('студент') || t.includes('обучен')) return '🎓';
  if (t.includes('лог') || t.includes('доставк') || t.includes('transport') || t.includes('груз')) return '📦';
  if (t.includes('финанс') || t.includes('банк') || t.includes('платёж') || t.includes('invest')) return '💰';
  if (t.includes('приложен') || t.includes('мобильн') || t.includes('app') || t.includes('ios') || t.includes('android')) return '📱';
  if (t.includes('ai') || t.includes('ии') || t.includes('нейр') || t.includes('machine learning')) return '🤖';
  if (t.includes('еда') || t.includes('ресторан') || t.includes('food') || t.includes('питан')) return '🍽️';
  if (t.includes('туризм') || t.includes('путешеств') || t.includes('travel') || t.includes('отель')) return '✈️';
  if (t.includes('эко') || t.includes('green') || t.includes('энерги') || t.includes('solar')) return '♻️';
  return '✦';
}


function HistoryPlaceholder() {
  const [analyses, setAnalyses] = useState<any[]>([]);
  const [myStartups, setMyStartups] = useState<any[]>([]);
  const [justAdded, setJustAdded] = useState<Record<string, boolean>>({});

  const reloadHistory = () => {
    const saved = localStorage.getItem('analysisHistory');
    if (saved) setAnalyses(JSON.parse(saved));
  };
  const reloadStartups = () => setMyStartups(loadMyStartups());

  useEffect(() => {
    reloadHistory();
    reloadStartups();
    window.addEventListener('analysisSaved', reloadHistory);
    window.addEventListener('myStartupsChanged', reloadStartups);
    return () => {
      window.removeEventListener('analysisSaved', reloadHistory);
      window.removeEventListener('myStartupsChanged', reloadStartups);
    };
  }, []);

  const loadAnalysis = (analysis: any) => {
    window.dispatchEvent(new CustomEvent('loadAnalysis', { detail: analysis }));
    window.dispatchEvent(new Event('switchToAnalyzeTab'));
  };

  const deleteAnalysis = (id: number, e: React.MouseEvent) => {
    e.stopPropagation();
    const updated = analyses.filter(a => a.id !== id);
    setAnalyses(updated);
    localStorage.setItem('analysisHistory', JSON.stringify(updated));
  };

  const addToProjects = (item: any, e: React.MouseEvent) => {
    e.stopPropagation();
    const current = loadMyStartups();
    const alreadyAdded = current.some(s => s.id === item.id);
    if (alreadyAdded) return;

    // Generate a name & emoji from the idea description
    const ideaText = item.ideaPreview || item.input?.ideaDescription || '';
    const emoji = pickEmoji(ideaText);

    const newProject = {
      ...item,
      name: ideaText.slice(0, 40) || 'Стартап',
      emoji,
      sector: item.input?.targetAudience || 'Стартап',
      addedAt: Date.now(),
    };

    saveMyStartups([...current, newProject]);
    setJustAdded(prev => ({ ...prev, [item.id]: true }));
    setTimeout(() => setJustAdded(prev => ({ ...prev, [item.id]: false })), 2000);
  };

  const isInProjects = (id: any) => myStartups.some(s => s.id === id);

  if (analyses.length === 0) {
    return (
      <div style={{ textAlign: 'center', paddingTop: 80 }}>
        <div style={{ fontSize: 48, marginBottom: 16 }}>📭</div>
        <h2 style={{ fontSize: 20, fontWeight: 700, color: '#ededee', marginBottom: 8 }}>История пуста</h2>
        <p style={{ fontSize: 14, color: '#8b8b9d' }}>Проведите первый анализ на вкладке «Дашборд»</p>
      </div>
    );
  }

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 28 }}>
        <div>
          <h2 style={{ fontSize: 22, fontWeight: 800, color: '#ededee', margin: '0 0 4px', letterSpacing: '-0.5px' }}>История анализов</h2>
          <p style={{ fontSize: 13, color: '#8b8b9d', margin: 0 }}>
            {analyses.length} анализ{analyses.length === 1 ? '' : analyses.length < 5 ? 'а' : 'ов'} сохранено
            {myStartups.length > 0 && ` · ${myStartups.length} в проектах`}
          </p>
        </div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 16 }}>
        {analyses.map((item, idx) => {
          const score = item.finalScore || 0;
          const scoreColor = score >= 70 ? '#30d158' : score >= 45 ? '#ff9f0a' : '#ff453a';
          const circ = 2 * Math.PI * 22;
          const offset = circ - (score / 100) * circ;
          const inProjects = isInProjects(item.id);
          const added = justAdded[item.id];

          return (
            <div
              key={item.id ?? item.timestamp ?? idx}
              onClick={() => loadAnalysis(item)}
              style={{
                background: 'rgba(255,255,255,0.025)',
                backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)',
                border: '1px solid rgba(255,255,255,0.07)',
                borderRadius: 18, padding: '20px', cursor: 'pointer',
                transition: 'all 0.2s ease',
                display: 'flex', flexDirection: 'column', gap: 16,
                position: 'relative', overflow: 'hidden',
              }}
              onMouseEnter={e => {
                const el = e.currentTarget as HTMLElement;
                el.style.background = 'rgba(255,255,255,0.045)';
                el.style.borderColor = 'rgba(139,92,246,0.35)';
                el.style.transform = 'translateY(-2px)';
                el.style.boxShadow = '0 8px 32px rgba(139,92,246,0.12)';
              }}
              onMouseLeave={e => {
                const el = e.currentTarget as HTMLElement;
                el.style.background = 'rgba(255,255,255,0.025)';
                el.style.borderColor = 'rgba(255,255,255,0.07)';
                el.style.transform = 'translateY(0)';
                el.style.boxShadow = 'none';
              }}
            >
              <div style={{
                position: 'absolute', top: -30, right: -30, width: 100, height: 100,
                borderRadius: '50%', background: `radial-gradient(circle, ${scoreColor}18 0%, transparent 70%)`,
                pointerEvents: 'none',
              }} />

              {/* Top row */}
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
                <div style={{
                  width: 38, height: 38, borderRadius: 10,
                  background: 'linear-gradient(135deg, rgba(139,92,246,0.25), rgba(59,130,246,0.25))',
                  border: '1px solid rgba(139,92,246,0.25)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16,
                }}>{pickEmoji(item.ideaPreview || item.input?.ideaDescription || '')}</div>
                <div style={{ display: 'flex', gap: 6 }}>
                  {/* Add to Projects button */}
                  <button
                    onClick={(e) => addToProjects(item, e)}
                    title={inProjects ? 'Уже в проектах' : 'Добавить в проекты'}
                    style={{
                      display: 'flex', alignItems: 'center', gap: 5,
                      padding: '5px 10px', borderRadius: 8,
                      background: inProjects
                        ? 'rgba(48,209,88,0.1)'
                        : added
                          ? 'rgba(48,209,88,0.15)'
                          : 'rgba(124,58,237,0.15)',
                      border: inProjects
                        ? '1px solid rgba(48,209,88,0.25)'
                        : '1px solid rgba(124,58,237,0.3)',
                      cursor: inProjects ? 'default' : 'pointer',
                      color: inProjects ? '#30d158' : '#a78bfa',
                      fontSize: 10, fontWeight: 600,
                      transition: 'all 0.15s',
                      pointerEvents: inProjects ? 'none' : 'auto',
                    }}
                    onMouseEnter={e => {
                      if (!inProjects) {
                        const el = e.currentTarget as HTMLElement;
                        el.style.background = 'rgba(124,58,237,0.25)';
                        el.style.color = '#c084fc';
                      }
                    }}
                    onMouseLeave={e => {
                      if (!inProjects) {
                        const el = e.currentTarget as HTMLElement;
                        el.style.background = 'rgba(124,58,237,0.15)';
                        el.style.color = '#a78bfa';
                      }
                    }}
                  >
                    {inProjects ? (
                      <>
                        <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
                          <path d="M2 6L5 9L10 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                        В проектах
                      </>
                    ) : (
                      <>
                        <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
                          <path d="M6 2V10M2 6H10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                        </svg>
                        {added ? 'Добавлено!' : 'В проекты'}
                      </>
                    )}
                  </button>
                  {/* Delete button */}
                  <button
                    onClick={(e) => deleteAnalysis(item.id, e)}
                    style={{
                      background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)',
                      cursor: 'pointer', color: '#52525e', padding: '5px',
                      borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center',
                      transition: 'all 0.15s',
                    }}
                    onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.color = '#f43f5e'; el.style.background = 'rgba(244,63,94,0.1)'; }}
                    onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.color = '#52525e'; el.style.background = 'rgba(255,255,255,0.04)'; }}
                  >
                    <svg width="13" height="13" viewBox="0 0 14 14" fill="none">
                      <path d="M2 2L12 12M12 2L2 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                    </svg>
                  </button>
                </div>
              </div>

              {/* Title + date */}
              <div>
                <div style={{ fontSize: 14, fontWeight: 700, color: '#ededee', lineHeight: 1.4, marginBottom: 5 }}>
                  {item.ideaPreview || item.input?.ideaDescription?.slice(0, 60) || 'Анализ'}
                </div>
                <div style={{ fontSize: 11, color: '#52525e' }}>
                  {new Date(item.timestamp).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' })}
                  {' · '}
                  {new Date(item.timestamp).toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' })}
                </div>
              </div>

              {/* Score ring + metrics */}
              <div style={{
                display: 'flex', alignItems: 'center', gap: 14,
                padding: '12px 14px', background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.06)', borderRadius: 12,
              }}>
                <div style={{ position: 'relative', width: 52, height: 52, flexShrink: 0 }}>
                  <svg width="52" height="52" style={{ transform: 'rotate(-90deg)' }}>
                    <circle cx="26" cy="26" r="22" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="5"/>
                    <circle cx="26" cy="26" r="22" fill="none" stroke={scoreColor} strokeWidth="5"
                      strokeDasharray={circ} strokeDashoffset={offset} strokeLinecap="round"/>
                  </svg>
                  <div style={{
                    position: 'absolute', inset: 0,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 13, fontWeight: 800, color: scoreColor,
                  }}>{score || '—'}</div>
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 10, color: '#52525e', marginBottom: 5, textTransform: 'uppercase', letterSpacing: '0.06em', fontWeight: 600 }}>Скор</div>
                  <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
                    {item.breakdown && Object.entries(item.breakdown).slice(0, 3).map(([key, val]: [string, any]) => {
                      const scoreVal = typeof val === 'object' && val !== null ? val.score : val;
                      return (
                        <span key={key} style={{
                          fontSize: 10, fontWeight: 600, padding: '2px 7px', borderRadius: 6,
                          background: 'rgba(255,255,255,0.05)', color: '#8b8b9d',
                        }}>{scoreVal}/10</span>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, fontSize: 12, fontWeight: 600, color: '#7c3aed' }}>
                <span>Открыть анализ</span>
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path d="M2 6H10M7 3L10 6L7 9" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// CALENDAR PLACEHOLDER
// ─────────────────────────────────────────────────────────────────────────────

function CalendarPlaceholder() {
  return (
    <div style={{ textAlign: 'center', paddingTop: 80 }}>
      <div style={{ fontSize: 48, marginBottom: 16 }}>📅</div>
      <h2 style={{ fontSize: 20, fontWeight: 700, color: '#ededee', marginBottom: 8 }}>Календарь</h2>
      <p style={{ fontSize: 14, color: '#8b8b9d' }}>Планируйте задачи и дедлайны вашего стартапа</p>
    </div>
  );
}