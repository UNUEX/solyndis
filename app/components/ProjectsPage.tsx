// ── PROJECTS PAGE ─────────────────────────────────────────────────────────────
'use client';

import { useState, useEffect, useCallback } from 'react';

// ── STORAGE ───────────────────────────────────────────────────────────────────

export function loadMyStartups(): any[] {
  try { return JSON.parse(localStorage.getItem('myStartups') || '[]'); } catch { return []; }
}
export function saveMyStartups(list: any[]) {
  localStorage.setItem('myStartups', JSON.stringify(list));
  window.dispatchEvent(new Event('myStartupsChanged'));
}

// ── CONSTANTS ─────────────────────────────────────────────────────────────────

const METRIC_LABELS: Record<string, string> = {
  problemSolutionFit: 'Problem-Solution Fit',
  marketPotential: 'Market Potential',
  feasibilityForStudents: 'Feasibility',
  competitionLevel: 'Competition',
  monetizationPotential: 'Monetization',
  executionRisk: 'Execution Risk',
};

type Bucket = 'active' | 'pipeline' | 'archive';

const BUCKET_CONFIG: Record<Bucket, { label: string; color: string; bg: string; icon: string }> = {
  active:   { label: 'Активные',  color: '#30d158', bg: 'rgba(48,209,88,0.12)',   icon: '▲' },
  pipeline: { label: 'Pipeline',  color: '#60a5fa', bg: 'rgba(96,165,250,0.12)',  icon: '→' },
  archive:  { label: 'Архив',     color: '#8b8b9d', bg: 'rgba(139,139,157,0.12)', icon: '▪' },
};

function scoreColor(s: number) {
  return s >= 70 ? '#30d158' : s >= 45 ? '#ff9f0a' : '#ff453a';
}

function pickEmoji(text: string): string {
  const t = (text || '').toLowerCase();
  if (t.includes('мед') || t.includes('health') || t.includes('клиник')) return '🏥';
  if (t.includes('агр') || t.includes('agri') || t.includes('ферм')) return '🌱';
  if (t.includes('edu') || t.includes('учеб') || t.includes('школ') || t.includes('студент')) return '🎓';
  if (t.includes('лог') || t.includes('доставк') || t.includes('груз')) return '📦';
  if (t.includes('финанс') || t.includes('банк') || t.includes('платёж')) return '💰';
  if (t.includes('приложен') || t.includes('мобильн') || t.includes('app')) return '📱';
  if (t.includes('ai') || t.includes('ии') || t.includes('нейр')) return '🤖';
  if (t.includes('еда') || t.includes('ресторан') || t.includes('food')) return '🍽️';
  if (t.includes('туризм') || t.includes('путешеств') || t.includes('travel')) return '✈️';
  if (t.includes('эко') || t.includes('green') || t.includes('solar')) return '♻️';
  return '✦';
}

function getName(p: any) {
  return p.name || p.ideaPreview || p.input?.ideaDescription?.slice(0, 40) || 'Стартап';
}

// ── MAIN COMPONENT ────────────────────────────────────────────────────────────

type ViewMode = 'grid' | 'detail' | 'compare';

export default function ProjectsPage() {
  const [startups, setStartups] = useState<any[]>([]);
  const [view, setView] = useState<ViewMode>('grid');
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [focusId, setFocusId] = useState<string | null>(null);
  const [movingId, setMovingId] = useState<string | null>(null);

  const reload = useCallback(() => {
    const list = loadMyStartups();
    setStartups(list);
    if (list.length > 0 && !focusId) {
      setFocusId(getKey(list[0]));
    }
  }, [focusId]);

  useEffect(() => {
    reload();
    window.addEventListener('myStartupsChanged', reload);
    return () => window.removeEventListener('myStartupsChanged', reload);
  }, [reload]);

  function getKey(p: any) { return p.id?.toString() ?? p.timestamp?.toString() ?? ''; }

  function toggleSelect(id: string) {
    setSelectedIds(prev =>
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  }

  function moveToBucket(id: string, bucket: Bucket) {
    const updated = startups.map(s =>
      getKey(s) === id ? { ...s, bucket, archivedAt: bucket === 'archive' ? Date.now() : s.archivedAt } : s
    );
    saveMyStartups(updated);
    setMovingId(null);
  }

  function removeStartup(id: string) {
    saveMyStartups(startups.filter(s => getKey(s) !== id));
    if (focusId === id) setFocusId(null);
    setSelectedIds(prev => prev.filter(x => x !== id));
  }

  const byBucket = (b: Bucket) => startups.filter(s => (s.bucket ?? 'active') === b);
  const focusedProject = startups.find(s => getKey(s) === focusId) ?? null;
  const compareProjects = selectedIds.length >= 2
    ? startups.filter(s => selectedIds.includes(getKey(s)))
    : startups;

  // ── HEADER TABS ────────────────────────────────────────────────────────────

  const tabs: { id: ViewMode; label: string; icon: string }[] = [
    { id: 'grid',    label: 'Все проекты', icon: '⊞' },
    { id: 'detail',  label: 'Детали',      icon: '◉' },
    { id: 'compare', label: 'Сравнение',   icon: '⇄' },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24, paddingBottom: 40 }}>

      {/* ── PAGE HEADER ── */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h2 style={{ fontSize: 22, fontWeight: 800, color: '#ededee', margin: '0 0 4px', letterSpacing: '-0.5px' }}>
            Мои стартапы
          </h2>
          <p style={{ fontSize: 12, color: '#8b8b9d', margin: 0 }}>
            {startups.length} проект{startups.length === 1 ? '' : startups.length < 5 ? 'а' : 'ов'}
            {startups.length > 0 && ` · ${byBucket('active').length} активных · ${byBucket('pipeline').length} pipeline · ${byBucket('archive').length} архив`}
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          {/* View tabs */}
          <div style={{
            display: 'flex', background: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(255,255,255,0.07)', borderRadius: 12, padding: 4, gap: 2,
          }}>
            {tabs.map(t => (
              <button
                key={t.id}
                onClick={() => setView(t.id)}
                style={{
                  padding: '6px 14px', borderRadius: 9, border: 'none', cursor: 'pointer',
                  background: view === t.id ? 'rgba(255,255,255,0.1)' : 'transparent',
                  color: view === t.id ? '#ededee' : '#8b8b9d',
                  fontSize: 12, fontWeight: 600,
                  display: 'flex', alignItems: 'center', gap: 6,
                  transition: 'all 0.15s',
                }}
              >
                <span style={{ fontSize: 14 }}>{t.icon}</span> {t.label}
              </button>
            ))}
          </div>

          {/* New analysis */}
          <button
            onClick={() => window.dispatchEvent(new Event('switchToAnalyzeTab'))}
            style={{
              display: 'flex', alignItems: 'center', gap: 7,
              padding: '9px 18px', borderRadius: 10, border: 'none', cursor: 'pointer',
              background: 'linear-gradient(135deg, #7c3aed, #3b82f6)',
              color: 'white', fontSize: 13, fontWeight: 600,
              boxShadow: '0 4px 20px rgba(124,58,237,0.4)',
              transition: 'all 0.15s',
            }}
            onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.transform = 'translateY(-1px)'; el.style.boxShadow = '0 8px 28px rgba(124,58,237,0.55)'; }}
            onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.transform = 'translateY(0)'; el.style.boxShadow = '0 4px 20px rgba(124,58,237,0.4)'; }}
          >
            ✦ Новый AI-анализ
          </button>
        </div>
      </div>

      {/* ── EMPTY STATE ── */}
      {startups.length === 0 && (
        <EmptyState />
      )}

      {/* ── GRID VIEW ── */}
      {view === 'grid' && startups.length > 0 && (
        <GridView
          startups={startups}
          byBucket={byBucket}
          getKey={getKey}
          focusId={focusId}
          setFocusId={(id: string) => { setFocusId(id); setView('detail'); }}
          selectedIds={selectedIds}
          toggleSelect={toggleSelect}
          movingId={movingId}
          setMovingId={setMovingId}
          moveToBucket={moveToBucket}
          removeStartup={removeStartup}
          onCompare={() => setView('compare')}
        />
      )}

      {/* ── DETAIL VIEW ── */}
      {view === 'detail' && startups.length > 0 && (
        <DetailView
          startups={startups}
          focusId={focusId}
          setFocusId={setFocusId}
          getKey={getKey}
          movingId={movingId}
          setMovingId={setMovingId}
          moveToBucket={moveToBucket}
          removeStartup={removeStartup}
        />
      )}

      {/* ── COMPARE VIEW ── */}
      {view === 'compare' && startups.length > 0 && (
        <CompareView
          startups={startups}
          compareProjects={compareProjects}
          selectedIds={selectedIds}
          toggleSelect={toggleSelect}
          getKey={getKey}
        />
      )}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// GRID VIEW — Канбан по бакетам
// ─────────────────────────────────────────────────────────────────────────────

// ── PIPELINE STAGES ───────────────────────────────────────────────────────────

const PIPELINE_STAGES = [
  { id: 'idea',       label: 'Идея',        color: '#8b5cf6', icon: '💡', desc: 'Концепция, гипотезы' },
  { id: 'validation', label: 'Валидация',   color: '#60a5fa', icon: '🔍', desc: 'Кастдев, CustDev' },
  { id: 'mvp',        label: 'MVP',         color: '#ff9f0a', icon: '🛠', desc: 'Разработка прототипа' },
  { id: 'launch',     label: 'Запуск',      color: '#30d158', icon: '🚀', desc: 'Первые пользователи' },
  { id: 'pitch',      label: 'Питч',        color: '#f43f5e', icon: '🎯', desc: 'Инвесторы, акселераторы' },
];

function GridView({ startups, byBucket, getKey, focusId, setFocusId, selectedIds, toggleSelect, movingId, setMovingId, moveToBucket, removeStartup, onCompare }: any) {
  const activeProjects = byBucket('active');
  const pipelineProjects = byBucket('pipeline');
  const archiveProjects = byBucket('archive');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>

      {/* Multi-select hint */}
      {selectedIds.length > 0 && (
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '10px 16px', borderRadius: 12,
          background: 'rgba(96,165,250,0.08)', border: '1px solid rgba(96,165,250,0.2)',
        }}>
          <span style={{ fontSize: 13, color: '#60a5fa', fontWeight: 600 }}>
            {selectedIds.length} проект{selectedIds.length < 5 ? 'а' : 'ов'} выбрано
          </span>
          <button onClick={onCompare} style={{
            padding: '6px 14px', borderRadius: 8, border: '1px solid rgba(96,165,250,0.3)',
            background: 'rgba(96,165,250,0.12)', color: '#60a5fa',
            fontSize: 12, fontWeight: 600, cursor: 'pointer',
          }}>
            ⇄ Сравнить выбранные
          </button>
        </div>
      )}

      {/* ── ACTIVE BUCKET ── */}
      <BucketSection bucket="active" projects={activeProjects} cfg={BUCKET_CONFIG.active}>
        {activeProjects.length === 0 ? (
          <EmptyBucket text="Добавьте проекты из «Истории анализов»" />
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(290px, 1fr))', gap: 12 }}>
            {activeProjects.map((p: any) => {
              const key = getKey(p);
              return (
                <GridCard key={key} project={p} isSelected={selectedIds.includes(key)}
                  onSelect={() => toggleSelect(key)} onOpen={() => setFocusId(key)}
                  movingId={movingId} setMovingId={setMovingId} moveToBucket={moveToBucket}
                  removeStartup={removeStartup} currentBucket="active" cardKey={key} />
              );
            })}
          </div>
        )}
      </BucketSection>

      {/* ── PIPELINE BUCKET ── */}
      <BucketSection bucket="pipeline" projects={pipelineProjects} cfg={BUCKET_CONFIG.pipeline}
        subtitle="Канбан-доска прогресса стартапов">
        <PipelineBoard projects={pipelineProjects} getKey={getKey} moveToBucket={moveToBucket}
          removeStartup={removeStartup} onOpen={(key: string) => setFocusId(key)} />
      </BucketSection>

      {/* ── ARCHIVE BUCKET ── */}
      <BucketSection bucket="archive" projects={archiveProjects} cfg={BUCKET_CONFIG.archive}
        subtitle="Приостановленные или завершённые проекты">
        <ArchiveSection projects={archiveProjects} getKey={getKey} moveToBucket={moveToBucket}
          removeStartup={removeStartup} />
      </BucketSection>

    </div>
  );
}

// ── BUCKET SECTION WRAPPER ────────────────────────────────────────────────────

function BucketSection({ bucket, projects, cfg, subtitle, children }: {
  bucket: Bucket; projects: any[]; cfg: typeof BUCKET_CONFIG[Bucket];
  subtitle?: string; children: React.ReactNode;
}) {
  const [collapsed, setCollapsed] = useState(false);
  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: collapsed ? 0 : 16 }}>
        <button onClick={() => setCollapsed(c => !c)} style={{
          background: 'none', border: 'none', cursor: 'pointer', padding: 0,
          display: 'flex', alignItems: 'center', gap: 8,
        }}>
          <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.07em', textTransform: 'uppercase', color: cfg.color }}>
            {cfg.icon} {cfg.label}
          </span>
          <span style={{
            fontSize: 10, fontWeight: 600, padding: '2px 8px', borderRadius: 20,
            background: cfg.bg, color: cfg.color, border: `1px solid ${cfg.color}30`,
          }}>{projects.length}</span>
          {subtitle && <span style={{ fontSize: 11, color: '#52525e' }}>· {subtitle}</span>}
        </button>
        <div style={{ flex: 1, height: 1, background: 'rgba(255,255,255,0.05)' }} />
        <button onClick={() => setCollapsed(c => !c)} style={{
          background: 'none', border: 'none', cursor: 'pointer', color: '#52525e', fontSize: 12,
          transition: 'transform 0.2s', transform: collapsed ? 'rotate(-90deg)' : 'rotate(0)',
        }}>▾</button>
      </div>
      {!collapsed && children}
    </div>
  );
}

function EmptyBucket({ text }: { text: string }) {
  return (
    <div style={{ padding: '20px', borderRadius: 14, textAlign: 'center', border: '1px dashed rgba(255,255,255,0.06)', fontSize: 12, color: '#52525e' }}>
      {text}
    </div>
  );
}

// ── PIPELINE BOARD ────────────────────────────────────────────────────────────

function PipelineBoard({ projects, getKey, moveToBucket, removeStartup, onOpen }: any) {
  // Each pipeline project has a pipelineStage field, default 'idea'
  const updateStage = (id: string, stage: string) => {
    const list = loadMyStartups();
    const updated = list.map((s: any) => getKey(s) === id ? { ...s, pipelineStage: stage } : s);
    saveMyStartups(updated);
  };

  if (projects.length === 0) {
    return (
      <div style={{
        padding: '24px', borderRadius: 16, textAlign: 'center',
        border: '1px dashed rgba(96,165,250,0.15)',
        background: 'rgba(96,165,250,0.02)',
      }}>
        <div style={{ fontSize: 28, marginBottom: 8 }}>🗂</div>
        <p style={{ fontSize: 13, color: '#52525e', margin: 0, lineHeight: 1.6 }}>
          Перемести сюда активные стартапы, которые хочешь отслеживать по этапам.<br/>
          <span style={{ color: '#60a5fa' }}>На каждой карточке нажми ⇄ → Pipeline</span>
        </p>
      </div>
    );
  }

  return (
    <div>
      {/* Stage headers */}
      <div style={{ display: 'grid', gridTemplateColumns: `repeat(${PIPELINE_STAGES.length}, 1fr)`, gap: 8, marginBottom: 12 }}>
        {PIPELINE_STAGES.map(stage => (
          <div key={stage.id} style={{
            textAlign: 'center', padding: '8px 6px', borderRadius: 10,
            background: `${stage.color}10`, border: `1px solid ${stage.color}25`,
          }}>
            <div style={{ fontSize: 16, marginBottom: 2 }}>{stage.icon}</div>
            <div style={{ fontSize: 11, fontWeight: 700, color: stage.color }}>{stage.label}</div>
            <div style={{ fontSize: 10, color: '#52525e', marginTop: 1 }}>{stage.desc}</div>
          </div>
        ))}
      </div>

      {/* Cards per project */}
      {projects.map((p: any) => {
        const key = getKey(p);
        const currentStage = p.pipelineStage || 'idea';
        const score = p.finalScore || 0;
        const sc = scoreColor(score);
        const name = getName(p);

        return (
          <div key={key} style={{
            background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.07)',
            borderRadius: 14, padding: '14px 16px', marginBottom: 10,
          }}>
            {/* Project row header */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
              <span style={{ fontSize: 18 }}>{p.emoji || pickEmoji(name)}</span>
              <span style={{ fontSize: 13, fontWeight: 700, color: '#ededee', flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {name}
              </span>
              <span style={{ fontSize: 13, fontWeight: 800, color: sc }}>{score}</span>
              <button onClick={() => onOpen(key)} style={{
                fontSize: 10, fontWeight: 600, color: '#60a5fa', background: 'rgba(96,165,250,0.1)',
                border: '1px solid rgba(96,165,250,0.2)', borderRadius: 6, padding: '3px 8px', cursor: 'pointer',
              }}>Детали →</button>
              <button onClick={() => { moveToBucket(key, 'active'); }} title="Вернуть в активные" style={{
                fontSize: 10, color: '#52525e', background: 'none', border: 'none', cursor: 'pointer',
                padding: '3px 6px', borderRadius: 6,
              }}>✕</button>
            </div>

            {/* Stage track */}
            <div style={{ display: 'grid', gridTemplateColumns: `repeat(${PIPELINE_STAGES.length}, 1fr)`, gap: 6 }}>
              {PIPELINE_STAGES.map((stage, idx) => {
                const stageIndex = PIPELINE_STAGES.findIndex(s => s.id === currentStage);
                const isDone = idx < stageIndex;
                const isCurrent = stage.id === currentStage;
                return (
                  <button
                    key={stage.id}
                    onClick={() => updateStage(key, stage.id)}
                    style={{
                      padding: '8px 4px', borderRadius: 8, border: 'none', cursor: 'pointer',
                      background: isCurrent
                        ? `${stage.color}25`
                        : isDone ? 'rgba(48,209,88,0.1)' : 'rgba(255,255,255,0.03)',
                      borderBottom: isCurrent ? `2px solid ${stage.color}` : isDone ? '2px solid #30d158' : '2px solid transparent',
                      transition: 'all 0.15s',
                      display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3,
                    }}
                    title={`Переставить на этап «${stage.label}»`}
                  >
                    <span style={{ fontSize: 14 }}>{isDone ? '✓' : stage.icon}</span>
                    <span style={{ fontSize: 9, fontWeight: 600, color: isCurrent ? stage.color : isDone ? '#30d158' : '#52525e' }}>
                      {stage.label}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Progress bar */}
            <div style={{ marginTop: 8, height: 3, background: 'rgba(255,255,255,0.05)', borderRadius: 2, overflow: 'hidden' }}>
              <div style={{
                height: '100%', borderRadius: 2,
                width: `${((PIPELINE_STAGES.findIndex(s => s.id === currentStage) + 1) / PIPELINE_STAGES.length) * 100}%`,
                background: `linear-gradient(90deg, #8b5cf6, #60a5fa)`,
                transition: 'width 0.4s ease',
              }} />
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ── ARCHIVE SECTION ───────────────────────────────────────────────────────────

function ArchiveSection({ projects, getKey, moveToBucket, removeStartup }: any) {
  if (projects.length === 0) {
    return (
      <div style={{
        padding: '24px', borderRadius: 16, textAlign: 'center',
        border: '1px dashed rgba(139,139,157,0.15)',
        background: 'rgba(139,139,157,0.02)',
      }}>
        <div style={{ fontSize: 28, marginBottom: 8 }}>🗄</div>
        <p style={{ fontSize: 13, color: '#52525e', margin: 0, lineHeight: 1.6 }}>
          Здесь хранятся приостановленные проекты.<br/>
          На карточке нажми ⇄ → Архив, чтобы переместить.
        </p>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      {projects.map((p: any) => {
        const key = getKey(p);
        const score = p.finalScore || 0;
        const sc = scoreColor(score);
        const name = getName(p);
        const archivedDate = p.archivedAt ? new Date(p.archivedAt).toLocaleDateString('ru-RU', { day: 'numeric', month: 'short', year: 'numeric' }) : null;

        return (
          <div key={key} style={{
            display: 'flex', alignItems: 'center', gap: 14, padding: '14px 18px',
            background: 'rgba(255,255,255,0.018)', border: '1px solid rgba(255,255,255,0.06)',
            borderRadius: 12, opacity: 0.8,
          }}>
            <span style={{ fontSize: 20, flexShrink: 0, filter: 'grayscale(0.5)' }}>{p.emoji || pickEmoji(name)}</span>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: '#a1a1aa', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {name}
              </div>
              {archivedDate && (
                <div style={{ fontSize: 11, color: '#52525e', marginTop: 2 }}>
                  Архивирован {archivedDate}
                </div>
              )}
            </div>
            <span style={{ fontSize: 13, fontWeight: 800, color: sc, opacity: 0.7 }}>{score}</span>
            <div style={{ display: 'flex', gap: 6, flexShrink: 0 }}>
              <button
                onClick={() => {
                  const list = loadMyStartups();
                  const updated = list.map((s: any) => getKey(s) === key ? { ...s, bucket: 'active', archivedAt: undefined } : s);
                  saveMyStartups(updated);
                }}
                title="Восстановить в активные"
                style={{
                  padding: '5px 10px', borderRadius: 8, cursor: 'pointer', fontSize: 11, fontWeight: 600,
                  background: 'rgba(48,209,88,0.1)', color: '#30d158',
                  border: '1px solid rgba(48,209,88,0.2)', transition: 'all 0.15s',
                }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(48,209,88,0.2)'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(48,209,88,0.1)'; }}
              >
                ↩ Восстановить
              </button>
              <button
                onClick={() => removeStartup(key)}
                title="Удалить навсегда"
                style={{
                  padding: '5px 8px', borderRadius: 8, cursor: 'pointer',
                  background: 'rgba(244,63,94,0.06)', color: '#f43f5e',
                  border: '1px solid rgba(244,63,94,0.15)', fontSize: 11, fontWeight: 600,
                  transition: 'all 0.15s',
                }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(244,63,94,0.15)'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(244,63,94,0.06)'; }}
              >
                🗑
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ── GRID CARD ─────────────────────────────────────────────────────────────────

function GridCard({ project: p, isSelected, onSelect, onOpen, movingId, setMovingId, moveToBucket, removeStartup, currentBucket, cardKey }: {
  project: any; isSelected: boolean; onSelect: () => void; onOpen: () => void;
  movingId: string | null; setMovingId: (id: string | null) => void;
  moveToBucket: (id: string, bucket: Bucket) => void; removeStartup: (id: string) => void;
  currentBucket: Bucket; cardKey: string;
}) {
  const [hovered, setHovered] = useState(false);
  const score = p.finalScore || 0;
  const sc = scoreColor(score);
  const r = 20; const circ = 2 * Math.PI * r;
  const offset = circ - (score / 100) * circ;
  const name = getName(p);
  const isMoving = movingId === cardKey;

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => { setHovered(false); }}
      style={{
        background: isSelected
          ? 'rgba(96,165,250,0.06)'
          : hovered ? 'rgba(255,255,255,0.04)' : 'rgba(255,255,255,0.022)',
        border: isSelected
          ? '1px solid rgba(96,165,250,0.35)'
          : hovered ? '1px solid rgba(139,92,246,0.25)' : '1px solid rgba(255,255,255,0.07)',
        borderRadius: 18, padding: '18px',
        transition: 'all 0.2s ease',
        transform: hovered ? 'translateY(-2px)' : 'translateY(0)',
        boxShadow: hovered ? '0 8px 28px rgba(139,92,246,0.12)' : 'none',
        position: 'relative', overflow: 'visible',
        cursor: 'pointer',
      }}
    >
      {/* Select checkbox */}
      <div
        onClick={(e) => { e.stopPropagation(); onSelect(); }}
        style={{
          position: 'absolute', top: 14, right: 14,
          width: 18, height: 18, borderRadius: 6,
          background: isSelected ? 'rgba(96,165,250,0.2)' : 'rgba(255,255,255,0.06)',
          border: isSelected ? '1.5px solid #60a5fa' : '1.5px solid rgba(255,255,255,0.12)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          transition: 'all 0.15s', zIndex: 2,
        }}
      >
        {isSelected && (
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
            <path d="M2 5L4 7.5L8 3" stroke="#60a5fa" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        )}
      </div>

      {/* Main content — clickable to open detail */}
      <div onClick={onOpen}>
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 11, marginBottom: 14, paddingRight: 24 }}>
          <div style={{
            width: 40, height: 40, borderRadius: 12, flexShrink: 0,
            background: 'linear-gradient(135deg, rgba(139,92,246,0.22), rgba(59,130,246,0.22))',
            border: '1px solid rgba(139,92,246,0.22)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20,
          }}>{p.emoji || pickEmoji(name)}</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 13.5, fontWeight: 700, color: '#ededee', marginBottom: 4, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {name}
            </div>
            <div style={{ fontSize: 10, fontWeight: 600, padding: '2px 8px', borderRadius: 6, display: 'inline-block',
              background: BUCKET_CONFIG[currentBucket].bg, color: BUCKET_CONFIG[currentBucket].color,
              border: `1px solid ${BUCKET_CONFIG[currentBucket].color}30`,
            }}>
              {BUCKET_CONFIG[currentBucket].label}
            </div>
          </div>
          {/* Score ring */}
          <div style={{ position: 'relative', width: 46, height: 46, flexShrink: 0 }}>
            <svg width="46" height="46" style={{ transform: 'rotate(-90deg)' }}>
              <circle cx="23" cy="23" r={r} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="4"/>
              <circle cx="23" cy="23" r={r} fill="none" stroke={sc} strokeWidth="4"
                strokeDasharray={circ} strokeDashoffset={offset} strokeLinecap="round"
                style={{ filter: `drop-shadow(0 0 3px ${sc}60)` }}
              />
            </svg>
            <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 800, color: '#ededee' }}>
              {score}
            </div>
          </div>
        </div>

        {/* Top 3 metrics */}
        {p.breakdown && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 5, marginBottom: 14 }}>
            {Object.entries(p.breakdown).slice(0, 3).map(([key, val]: [string, any]) => {
              const scoreVal = typeof val === 'object' && val !== null ? (val.score ?? 0) : (val ?? 0);
              const c = scoreVal >= 7 ? '#30d158' : scoreVal >= 4 ? '#ff9f0a' : '#ff453a';
              return (
                <div key={key} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ fontSize: 10, color: '#8b8b9d', width: 100, flexShrink: 0 }}>
                    {(METRIC_LABELS[key] || key).split(' ')[0]}
                  </span>
                  <div style={{ flex: 1, height: 3, background: 'rgba(255,255,255,0.06)', borderRadius: 2, overflow: 'hidden' }}>
                    <div style={{ height: '100%', width: `${scoreVal * 10}%`, background: c, borderRadius: 2 }} />
                  </div>
                  <span style={{ fontSize: 10, fontWeight: 700, color: c, width: 16, textAlign: 'right' }}>{scoreVal}</span>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Footer actions */}
      <div style={{
        borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: 12,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <span style={{ fontSize: 11, fontWeight: 600, color: sc }}>
          {score >= 70 ? '● Высокий' : score >= 45 ? '● Средний' : '● Низкий'}
        </span>
        <div style={{ display: 'flex', gap: 6 }}>
          {/* Move bucket button */}
          <div style={{ position: 'relative' }}>
            <button
              onClick={(e) => { e.stopPropagation(); setMovingId(isMoving ? null : cardKey); }}
              title="Переместить"
              style={{
                width: 26, height: 26, borderRadius: 7,
                background: isMoving ? 'rgba(139,92,246,0.15)' : 'rgba(255,255,255,0.04)',
                border: isMoving ? '1px solid rgba(139,92,246,0.3)' : '1px solid rgba(255,255,255,0.08)',
                color: isMoving ? '#a78bfa' : '#8b8b9d', cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12,
                transition: 'all 0.15s',
              }}
            >
              ⇄
            </button>
            {isMoving && (
              <div style={{
                position: 'absolute', bottom: '110%', right: 0,
                background: '#18181f', border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: 10, overflow: 'hidden',
                boxShadow: '0 8px 28px rgba(0,0,0,0.5)', zIndex: 50, minWidth: 140,
              }}
                onClick={e => e.stopPropagation()}
              >
                <div style={{ padding: '8px 12px 6px', fontSize: 10, color: '#52525e', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                  Переместить в
                </div>
                {(['active', 'pipeline', 'archive'] as Bucket[]).filter(b => b !== currentBucket).map(b => {
                  const cfg = BUCKET_CONFIG[b];
                  return (
                    <button
                      key={b}
                      onClick={() => moveToBucket(cardKey, b)}
                      style={{
                        width: '100%', display: 'flex', alignItems: 'center', gap: 8,
                        padding: '8px 12px', background: 'transparent', border: 'none',
                        color: cfg.color, cursor: 'pointer', fontSize: 12, fontWeight: 600,
                        transition: 'background 0.1s',
                      }}
                      onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = cfg.bg; }}
                      onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'transparent'; }}
                    >
                      <span>{cfg.icon}</span> {cfg.label}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
          {/* Remove */}
          <button
            onClick={(e) => { e.stopPropagation(); removeStartup(cardKey); }}
            title="Удалить из проектов"
            style={{
              width: 26, height: 26, borderRadius: 7,
              background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)',
              color: '#52525e', cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              transition: 'all 0.15s',
            }}
            onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.color = '#f43f5e'; el.style.background = 'rgba(244,63,94,0.1)'; }}
            onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.color = '#52525e'; el.style.background = 'rgba(255,255,255,0.04)'; }}
          >
            <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
              <path d="M2 2L10 10M10 2L2 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// DETAIL VIEW — левая панель со списком + правая с полным анализом
// ─────────────────────────────────────────────────────────────────────────────

function DetailView({ startups, focusId, setFocusId, getKey, movingId, setMovingId, moveToBucket, removeStartup }: any) {
  const focused = startups.find((s: any) => getKey(s) === focusId) ?? startups[0];
  const score = focused?.finalScore || 0;
  const sc = scoreColor(score);
  const breakdown = focused?.breakdown ?? {};
  const name = focused ? getName(focused) : '—';
  const currentBucket: Bucket = focused?.bucket ?? 'active';
  const cfg = BUCKET_CONFIG[currentBucket];
  const isMoving = movingId === focusId;

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '260px 1fr', gap: 14 }}>

      {/* ── LEFT: project list ── */}
      <div style={{
        background: 'rgba(255,255,255,0.022)', border: '1px solid rgba(255,255,255,0.07)',
        borderRadius: 20, overflow: 'hidden', height: 'fit-content',
      }}>
        <div style={{ padding: '14px 16px', borderBottom: '1px solid rgba(255,255,255,0.06)', fontSize: 12, fontWeight: 700, color: '#ededee' }}>
          Все проекты
        </div>
        {startups.map((p: any) => {
          const key = getKey(p);
          const ps = p.finalScore || 0;
          const psc = scoreColor(ps);
          const isActive = focusId === key;
          const pbucket: Bucket = p.bucket ?? 'active';
          const pcfg = BUCKET_CONFIG[pbucket];
          return (
            <div
              key={key}
              onClick={() => setFocusId(key)}
              style={{
                display: 'flex', alignItems: 'center', gap: 10,
                padding: '10px 14px', cursor: 'pointer',
                background: isActive ? 'rgba(139,92,246,0.1)' : 'transparent',
                borderLeft: isActive ? '2px solid #8b5cf6' : '2px solid transparent',
                transition: 'all 0.15s',
              }}
              onMouseEnter={e => { if (!isActive) (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.03)'; }}
              onMouseLeave={e => { if (!isActive) (e.currentTarget as HTMLElement).style.background = 'transparent'; }}
            >
              <div style={{
                width: 32, height: 32, borderRadius: 9, flexShrink: 0,
                background: 'rgba(255,255,255,0.06)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16,
              }}>{p.emoji || pickEmoji(getName(p))}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 12, fontWeight: 600, color: isActive ? '#ededee' : '#a1a1aa', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {getName(p)}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginTop: 2 }}>
                  <span style={{ fontSize: 9, fontWeight: 600, color: pcfg.color }}>{pcfg.icon} {pcfg.label}</span>
                </div>
              </div>
              <span style={{ fontSize: 12, fontWeight: 800, color: psc, flexShrink: 0 }}>{ps}</span>
            </div>
          );
        })}
      </div>

      {/* ── RIGHT: full detail ── */}
      {focused && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>

          {/* Header card */}
          <div style={{
            background: `linear-gradient(135deg, rgba(139,92,246,0.08), rgba(59,130,246,0.05))`,
            border: '1px solid rgba(139,92,246,0.2)', borderRadius: 20, padding: '20px 24px',
            display: 'flex', alignItems: 'center', gap: 20,
          }}>
            <div style={{
              width: 56, height: 56, borderRadius: 16, flexShrink: 0,
              background: 'linear-gradient(135deg, rgba(139,92,246,0.3), rgba(59,130,246,0.3))',
              border: '1px solid rgba(139,92,246,0.3)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28,
            }}>{focused.emoji || pickEmoji(name)}</div>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                <h3 style={{ fontSize: 18, fontWeight: 800, color: '#ededee', margin: 0, letterSpacing: '-0.4px' }}>{name}</h3>
                <span style={{
                  fontSize: 10, fontWeight: 600, padding: '3px 9px', borderRadius: 7,
                  background: cfg.bg, color: cfg.color, border: `1px solid ${cfg.color}30`,
                }}>{cfg.label}</span>
              </div>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {focused.input?.targetAudience && (
                  <span style={{ fontSize: 11, color: '#8b8b9d' }}>👥 {focused.input.targetAudience}</span>
                )}
                {focused.input?.status && (
                  <span style={{ fontSize: 11, color: '#8b8b9d' }}>📍 {focused.input.status}</span>
                )}
                {focused.addedAt && (
                  <span style={{ fontSize: 11, color: '#52525e' }}>
                    Добавлен {new Date(focused.addedAt).toLocaleDateString('ru-RU', { day: 'numeric', month: 'short' })}
                  </span>
                )}
              </div>
            </div>

            {/* Big score */}
            <div style={{ textAlign: 'center', flexShrink: 0 }}>
              <div style={{ position: 'relative', width: 80, height: 80 }}>
                <svg width="80" height="80" style={{ transform: 'rotate(-90deg)' }}>
                  <circle cx="40" cy="40" r="34" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="6"/>
                  <circle cx="40" cy="40" r="34" fill="none" stroke={sc} strokeWidth="6"
                    strokeDasharray={2 * Math.PI * 34}
                    strokeDashoffset={2 * Math.PI * 34 - (score / 100) * 2 * Math.PI * 34}
                    strokeLinecap="round"
                    style={{ filter: `drop-shadow(0 0 6px ${sc}70)`, transition: 'stroke-dashoffset 1.2s cubic-bezier(.16,1,.3,1)' }}
                  />
                </svg>
                <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                  <span style={{ fontSize: 22, fontWeight: 800, color: '#ededee', letterSpacing: '-1px', lineHeight: 1 }}>{score}</span>
                  <span style={{ fontSize: 9, color: '#52525e', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Score</span>
                </div>
              </div>
              <div style={{ fontSize: 11, fontWeight: 600, color: sc, marginTop: 4 }}>
                {score >= 70 ? 'Высокий' : score >= 45 ? 'Средний' : 'Низкий'}
              </div>
            </div>

            {/* Actions */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6, flexShrink: 0 }}>
              {/* Move bucket */}
              <div style={{ position: 'relative' }}>
                <button
                  onClick={() => setMovingId(isMoving ? null : focusId)}
                  style={{
                    padding: '7px 12px', borderRadius: 9,
                    background: isMoving ? 'rgba(139,92,246,0.15)' : 'rgba(255,255,255,0.05)',
                    border: isMoving ? '1px solid rgba(139,92,246,0.3)' : '1px solid rgba(255,255,255,0.09)',
                    color: isMoving ? '#a78bfa' : '#8b8b9d', cursor: 'pointer',
                    fontSize: 11, fontWeight: 600,
                    display: 'flex', alignItems: 'center', gap: 6,
                    transition: 'all 0.15s',
                  }}
                >
                  ⇄ Переместить
                </button>
                {isMoving && (
                  <div style={{
                    position: 'absolute', top: '110%', right: 0,
                    background: '#18181f', border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: 10, overflow: 'hidden',
                    boxShadow: '0 8px 28px rgba(0,0,0,0.5)', zIndex: 50, minWidth: 140,
                  }}>
                    <div style={{ padding: '8px 12px 6px', fontSize: 10, color: '#52525e', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                      Переместить в
                    </div>
                    {(['active', 'pipeline', 'archive'] as Bucket[]).filter(b => b !== currentBucket).map(b => {
                      const bcfg = BUCKET_CONFIG[b];
                      return (
                        <button
                          key={b}
                          onClick={() => moveToBucket(focusId, b)}
                          style={{
                            width: '100%', display: 'flex', alignItems: 'center', gap: 8,
                            padding: '8px 12px', background: 'transparent', border: 'none',
                            color: bcfg.color, cursor: 'pointer', fontSize: 12, fontWeight: 600,
                            transition: 'background 0.1s',
                          }}
                          onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = bcfg.bg; }}
                          onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'transparent'; }}
                        >
                          <span>{bcfg.icon}</span> {bcfg.label}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
              <button
                onClick={() => removeStartup(focusId)}
                style={{
                  padding: '7px 12px', borderRadius: 9,
                  background: 'rgba(244,63,94,0.06)', border: '1px solid rgba(244,63,94,0.15)',
                  color: '#f43f5e', cursor: 'pointer', fontSize: 11, fontWeight: 600,
                  display: 'flex', alignItems: 'center', gap: 6,
                  transition: 'all 0.15s',
                }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(244,63,94,0.12)'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(244,63,94,0.06)'; }}
              >
                ✕ Удалить
              </button>
            </div>
          </div>

          {/* Idea description */}
          {focused.input?.ideaDescription && (
            <div style={{
              background: 'rgba(255,255,255,0.022)', border: '1px solid rgba(255,255,255,0.07)',
              borderRadius: 16, padding: '16px 20px',
            }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: '#52525e', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 10 }}>
                Описание идеи
              </div>
              <p style={{ fontSize: 13, color: '#c4c4cc', lineHeight: 1.65, margin: 0 }}>
                {focused.input.ideaDescription}
              </p>
              {focused.input.problemStatement && (
                <>
                  <div style={{ fontSize: 11, fontWeight: 700, color: '#52525e', textTransform: 'uppercase', letterSpacing: '0.07em', margin: '14px 0 8px' }}>
                    Проблема
                  </div>
                  <p style={{ fontSize: 13, color: '#c4c4cc', lineHeight: 1.65, margin: 0 }}>
                    {focused.input.problemStatement}
                  </p>
                </>
              )}
            </div>
          )}

          {/* Full metric breakdown */}
          <div style={{
            background: 'rgba(255,255,255,0.022)', border: '1px solid rgba(255,255,255,0.07)',
            borderRadius: 16, overflow: 'hidden',
          }}>
            <div style={{ padding: '14px 20px', borderBottom: '1px solid rgba(255,255,255,0.06)', fontSize: 13, fontWeight: 700, color: '#ededee' }}>
              Детальные метрики
            </div>
            <div style={{ padding: '8px 20px 16px' }}>
              {Object.keys(breakdown).length === 0 ? (
                <div style={{ textAlign: 'center', padding: '20px 0', fontSize: 12, color: '#52525e' }}>Нет данных метрик</div>
              ) : (
                Object.entries(breakdown).map(([key, val]: [string, any]) => {
                  const scoreVal = typeof val === 'object' && val !== null ? (val.score ?? 0) : (val ?? 0);
                  const rationale = typeof val === 'object' && val !== null ? val.rationale : null;
                  const c = scoreVal >= 7 ? '#30d158' : scoreVal >= 4 ? '#ff9f0a' : '#ff453a';
                  return (
                    <div key={key} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '11px 0', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                      <div style={{ width: 170, flexShrink: 0 }}>
                        <div style={{ fontSize: 12.5, color: '#c4c4cc', fontWeight: 500 }}>{METRIC_LABELS[key] || key}</div>
                        {rationale && <div style={{ fontSize: 10, color: '#52525e', marginTop: 2, lineHeight: 1.4 }}>{rationale}</div>}
                      </div>
                      <div style={{ flex: 1, height: 8, background: 'rgba(255,255,255,0.06)', borderRadius: 4, overflow: 'hidden' }}>
                        <div style={{
                          height: '100%', width: `${scoreVal * 10}%`, background: c, borderRadius: 4,
                          transition: 'width 1.2s cubic-bezier(.16,1,.3,1)',
                          boxShadow: `0 0 8px ${c}50`,
                        }} />
                      </div>
                      <div style={{ width: 44, textAlign: 'right', flexShrink: 0 }}>
                        <span style={{ fontSize: 15, fontWeight: 800, color: c }}>{scoreVal}</span>
                        <span style={{ fontSize: 10, color: '#52525e' }}>/10</span>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          {/* AI Summary */}
          {focused.summary && (
            <div style={{
              background: 'rgba(139,92,246,0.04)', border: '1px solid rgba(139,92,246,0.15)',
              borderRadius: 16, padding: '16px 20px',
            }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: '#a78bfa', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 10 }}>
                ✦ AI-заключение
              </div>
              <p style={{ fontSize: 13, color: '#c4c4cc', lineHeight: 1.7, margin: 0 }}>{focused.summary}</p>
            </div>
          )}

          {/* Risks */}
          {focused.risks && focused.risks.length > 0 && (
            <div style={{
              background: 'rgba(255,255,255,0.022)', border: '1px solid rgba(255,255,255,0.07)',
              borderRadius: 16, padding: '16px 20px',
            }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: '#52525e', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 12 }}>
                ⚠ Ключевые риски
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {focused.risks.map((risk: any, i: number) => (
                  <div key={i} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                    <span style={{ fontSize: 11, color: '#ff9f0a', flexShrink: 0, marginTop: 1 }}>▲</span>
                    <span style={{ fontSize: 12, color: '#c4c4cc', lineHeight: 1.5 }}>
                      {typeof risk === 'string' ? risk : risk.description || risk.text || JSON.stringify(risk)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Roadmap */}
          {focused.roadmap && focused.roadmap.length > 0 && (
            <div style={{
              background: 'rgba(255,255,255,0.022)', border: '1px solid rgba(255,255,255,0.07)',
              borderRadius: 16, padding: '16px 20px',
            }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: '#52525e', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 12 }}>
                🗺 Roadmap
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {focused.roadmap.map((step: any, i: number) => (
                  <div key={i} style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                    <div style={{
                      width: 22, height: 22, borderRadius: '50%', flexShrink: 0,
                      background: 'rgba(139,92,246,0.2)', border: '1px solid rgba(139,92,246,0.3)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: 10, fontWeight: 700, color: '#a78bfa',
                    }}>{i + 1}</div>
                    <span style={{ fontSize: 12, color: '#c4c4cc', lineHeight: 1.5, paddingTop: 2 }}>
                      {typeof step === 'string' ? step : step.action || step.text || step.description || JSON.stringify(step)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// COMPARE VIEW — радар-диаграмма + таблица
// ─────────────────────────────────────────────────────────────────────────────

const COMPARE_COLORS = ['#8b5cf6', '#60a5fa', '#30d158', '#ff9f0a', '#f43f5e', '#e879f9'];

function CompareView({ startups, compareProjects, selectedIds, toggleSelect, getKey }: any) {
  const allKeys = Array.from(new Set(
    startups.flatMap((s: any) => Object.keys(s.breakdown ?? {}))
  )) as string[];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>

      {/* Project selector */}
      <div style={{
        background: 'rgba(255,255,255,0.022)', border: '1px solid rgba(255,255,255,0.07)',
        borderRadius: 16, padding: '14px 20px',
      }}>
        <div style={{ fontSize: 12, fontWeight: 700, color: '#ededee', marginBottom: 12 }}>
          Выберите проекты для сравнения
          <span style={{ fontSize: 11, color: '#8b8b9d', fontWeight: 400, marginLeft: 8 }}>
            {selectedIds.length === 0 ? '(показываются все)' : `${selectedIds.length} выбрано`}
          </span>
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {startups.map((p: any, i: number) => {
            const key = getKey(p);
            const isSelected = selectedIds.includes(key);
            const color = COMPARE_COLORS[i % COMPARE_COLORS.length];
            return (
              <button
                key={key}
                onClick={() => toggleSelect(key)}
                style={{
                  display: 'flex', alignItems: 'center', gap: 7,
                  padding: '6px 12px', borderRadius: 10, cursor: 'pointer',
                  background: isSelected ? `${color}18` : 'rgba(255,255,255,0.04)',
                  border: isSelected ? `1px solid ${color}40` : '1px solid rgba(255,255,255,0.08)',
                  color: isSelected ? color : '#8b8b9d',
                  fontSize: 12, fontWeight: 600, transition: 'all 0.15s',
                }}
              >
                <span style={{ width: 8, height: 8, borderRadius: '50%', background: isSelected ? color : 'rgba(255,255,255,0.2)', display: 'inline-block' }} />
                {p.emoji || '✦'} {getName(p).slice(0, 18)}
                <span style={{ fontSize: 11, color: isSelected ? color : '#52525e', fontWeight: 700 }}>
                  {p.finalScore ?? 0}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Radar chart */}
      <div style={{
        background: 'rgba(255,255,255,0.022)', border: '1px solid rgba(255,255,255,0.07)',
        borderRadius: 20, padding: '20px',
        display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, alignItems: 'center',
      }}>
        <RadarChart projects={compareProjects} allKeys={allKeys} getKey={getKey} startups={startups} />
        {/* Legend */}
        <div>
          <div style={{ fontSize: 11, fontWeight: 700, color: '#52525e', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 14 }}>
            Легенда
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {compareProjects.map((p: any, i: number) => {
              const color = COMPARE_COLORS[i % COMPARE_COLORS.length];
              const sc = p.finalScore ?? 0;
              const scCol = scoreColor(sc);
              return (
                <div key={getKey(p)} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div style={{ width: 12, height: 12, borderRadius: 3, background: color, flexShrink: 0 }} />
                  <span style={{ fontSize: 13, color: '#c4c4cc', fontWeight: 500, flex: 1 }}>
                    {p.emoji || '✦'} {getName(p).slice(0, 22)}
                  </span>
                  <span style={{ fontSize: 14, fontWeight: 800, color: scCol }}>{sc}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Comparison table */}
      <div style={{
        background: 'rgba(255,255,255,0.022)', border: '1px solid rgba(255,255,255,0.07)',
        borderRadius: 20, overflow: 'hidden',
      }}>
        <div style={{ padding: '14px 20px', borderBottom: '1px solid rgba(255,255,255,0.06)', fontSize: 13, fontWeight: 700, color: '#ededee' }}>
          Детальное сравнение метрик
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: 'rgba(255,255,255,0.02)' }}>
                <th style={{ padding: '10px 20px', textAlign: 'left', fontSize: 11, color: '#52525e', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.07em', whiteSpace: 'nowrap' }}>
                  Метрика
                </th>
                {compareProjects.map((p: any, i: number) => {
                  const color = COMPARE_COLORS[i % COMPARE_COLORS.length];
                  return (
                    <th key={getKey(p)} style={{ padding: '10px 16px', textAlign: 'center', whiteSpace: 'nowrap' }}>
                      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3 }}>
                        <span style={{ fontSize: 16 }}>{p.emoji || '✦'}</span>
                        <span style={{ fontSize: 11, fontWeight: 700, color }}>{getName(p).slice(0, 14)}</span>
                      </div>
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody>
              {/* Score row */}
              <tr style={{ background: 'rgba(255,255,255,0.015)' }}>
                <td style={{ padding: '12px 20px', fontSize: 12, fontWeight: 700, color: '#ededee' }}>
                  🏆 Итоговый скор
                </td>
                {compareProjects.map((p: any) => {
                  const sc = p.finalScore ?? 0;
                  const scCol = scoreColor(sc);
                  return (
                    <td key={getKey(p)} style={{ padding: '12px 16px', textAlign: 'center' }}>
                      <span style={{ fontSize: 18, fontWeight: 800, color: scCol }}>{sc}</span>
                    </td>
                  );
                })}
              </tr>
              {/* Metric rows */}
              {allKeys.map((key, idx) => {
                const values = compareProjects.map((p: any) => {
                  const raw = p.breakdown?.[key] ?? null;
                  return raw === null ? null : (typeof raw === 'object' ? (raw.score ?? 0) : raw);
                });
                const max = Math.max(...values.filter((v: any) => v !== null));
                return (
                  <tr key={key} style={{ background: idx % 2 === 0 ? 'transparent' : 'rgba(255,255,255,0.01)' }}>
                    <td style={{ padding: '10px 20px', fontSize: 12, color: '#8b8b9d' }}>
                      {METRIC_LABELS[key] || key}
                    </td>
                    {compareProjects.map((p: any) => {
                      const raw = p.breakdown?.[key] ?? null;
                      const val = raw === null ? null : (typeof raw === 'object' ? (raw.score ?? 0) : raw);
                      const c = val === null ? '#52525e' : val >= 7 ? '#30d158' : val >= 4 ? '#ff9f0a' : '#ff453a';
                      const isBest = val !== null && val === max && max > 0;
                      return (
                        <td key={getKey(p)} style={{ padding: '10px 16px', textAlign: 'center' }}>
                          {val === null ? (
                            <span style={{ fontSize: 12, color: '#52525e' }}>—</span>
                          ) : (
                            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3 }}>
                              <span style={{
                                fontSize: 14, fontWeight: 800, color: c,
                                padding: isBest ? '2px 7px' : '0',
                                background: isBest ? `${c}18` : 'transparent',
                                borderRadius: isBest ? 6 : 0,
                                border: isBest ? `1px solid ${c}30` : 'none',
                              }}>{val}</span>
                              <div style={{ width: 40, height: 3, background: 'rgba(255,255,255,0.06)', borderRadius: 2, overflow: 'hidden' }}>
                                <div style={{ height: '100%', width: `${val * 10}%`, background: c, borderRadius: 2 }} />
                              </div>
                            </div>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ── RADAR CHART (SVG) ─────────────────────────────────────────────────────────

function RadarChart({ projects, allKeys, getKey, startups }: any) {
  if (allKeys.length === 0) return null;
  const cx = 180, cy = 180, maxR = 130;
  const n = allKeys.length;
  const angle = (i: number) => (2 * Math.PI * i) / n - Math.PI / 2;
  const pt = (i: number, r: number) => ({
    x: cx + r * Math.cos(angle(i)),
    y: cy + r * Math.sin(angle(i)),
  });

  const gridLevels = [2, 4, 6, 8, 10];

  return (
    <div style={{ display: 'flex', justifyContent: 'center' }}>
      <svg width={360} height={360} viewBox="0 0 360 360">
        {/* Grid */}
        {gridLevels.map(level => {
          const r = (level / 10) * maxR;
          const pts = allKeys.map((_: any, i: number) => pt(i, r));
          const d = pts.map((p: any, i: number) => `${i === 0 ? 'M' : 'L'}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ') + ' Z';
          return <path key={level} d={d} fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />;
        })}
        {/* Axis lines */}
        {allKeys.map((_: any, i: number) => {
          const outer = pt(i, maxR);
          return <line key={i} x1={cx} y1={cy} x2={outer.x.toFixed(1)} y2={outer.y.toFixed(1)} stroke="rgba(255,255,255,0.06)" strokeWidth="1" />;
        })}
        {/* Axis labels */}
        {allKeys.map((key: string, i: number) => {
          const labelR = maxR + 22;
          const { x, y } = pt(i, labelR);
          const label = (METRIC_LABELS[key] || key).split(' ')[0];
          return (
            <text key={key} x={x.toFixed(1)} y={y.toFixed(1)} textAnchor="middle" dominantBaseline="middle"
              fill="#8b8b9d" fontSize="10" fontWeight="600">
              {label}
            </text>
          );
        })}
        {/* Data polygons */}
        {projects.map((p: any, pi: number) => {
          const color = COMPARE_COLORS[pi % COMPARE_COLORS.length];
          const pts = allKeys.map((key: string, i: number) => {
            const raw = p.breakdown?.[key] ?? 0;
            const val = typeof raw === 'object' && raw !== null ? (raw.score ?? 0) : raw;
            const r = (val / 10) * maxR;
            return pt(i, r);
          });
          const d = pts.map((p: any, i: number) => `${i === 0 ? 'M' : 'L'}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ') + ' Z';
          return (
            <g key={getKey(p)}>
              <path d={d} fill={color + '20'} stroke={color} strokeWidth="2" strokeLinejoin="round" />
              {pts.map((dot: any, i: number) => (
                <circle key={i} cx={dot.x.toFixed(1)} cy={dot.y.toFixed(1)} r="3.5" fill={color} stroke="#0a0a0f" strokeWidth="1.5" />
              ))}
            </g>
          );
        })}
        {/* Center dot */}
        <circle cx={cx} cy={cy} r="3" fill="rgba(255,255,255,0.15)" />
      </svg>
    </div>
  );
}

// ── EMPTY STATE ───────────────────────────────────────────────────────────────

function EmptyState() {
  return (
    <div style={{
      textAlign: 'center', paddingTop: 70, paddingBottom: 70,
      background: 'rgba(255,255,255,0.015)',
      border: '1px dashed rgba(255,255,255,0.08)',
      borderRadius: 24,
    }}>
      <div style={{ fontSize: 52, marginBottom: 16 }}>🚀</div>
      <h3 style={{ fontSize: 20, fontWeight: 700, color: '#ededee', marginBottom: 8, margin: '0 0 8px' }}>Пока нет проектов</h3>
      <p style={{ fontSize: 13, color: '#8b8b9d', margin: '0 auto 24px', maxWidth: 340, lineHeight: 1.6 }}>
        Проведите AI-анализ стартапа, затем добавьте его сюда из вкладки «История анализов»
      </p>
      <button
        onClick={() => window.dispatchEvent(new Event('switchToAnalyzeTab'))}
        style={{
          padding: '10px 22px', borderRadius: 12, cursor: 'pointer',
          background: 'rgba(124,58,237,0.18)', color: '#a78bfa',
          fontSize: 13, fontWeight: 600,
          border: '1px solid rgba(124,58,237,0.3)',
          transition: 'all 0.15s',
        }}
      >
        Запустить анализ →
      </button>
    </div>
  );
}