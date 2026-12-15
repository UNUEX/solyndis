// ── COMPONENT: ANALYSIS CARD ─────────────────────────────────────────────────
'use client';

import { useState } from 'react';

// ── TYPES ─────────────────────────────────────────────────────────────────────
interface AnalysisCardProps {
  projectName?: string;
  score?: number;
  status?: 'active' | 'draft' | 'archived';
  date?: string;
  tags?: string[];
  metrics?: {
    label: string;
    score: number;
  }[];
  onClick?: () => void;
}

// ── COMPONENT ─────────────────────────────────────────────────────────────────
export default function AnalysisCard({
  projectName = 'MedLearn KZ',
  score = 82,
  status = 'active',
  date = 'Dec 19 – Dec 24',
  tags = ['HealthTech', 'EdTech'],
  metrics = [
    { label: 'Problem-Solution Fit', score: 9 },
    { label: 'Market Potential', score: 8 },
    { label: 'Feasibility', score: 6 },
    { label: 'Monetization', score: 8 },
  ],
  onClick,
}: AnalysisCardProps) {
  const [hovered, setHovered] = useState(false);

  const scoreColor = score >= 70 ? '#30d158' : score >= 45 ? '#ff9f0a' : '#ff453a';
  const statusConfig = {
    active: { label: 'Активен', color: '#30d158', bg: 'rgba(48,209,88,0.1)' },
    draft: { label: 'Черновик', color: '#ff9f0a', bg: 'rgba(255,159,10,0.1)' },
    archived: { label: 'Архив', color: '#8b8b9d', bg: 'rgba(139,139,157,0.1)' },
  }[status];

  const r = 20;
  const circ = 2 * Math.PI * r;
  const offset = circ - (score / 100) * circ;

  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        padding: '20px',
        background: hovered ? 'rgba(255,255,255,0.045)' : 'rgba(255,255,255,0.025)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        border: hovered ? '1px solid rgba(59,130,246,0.3)' : '1px solid #272732',
        borderRadius: 16,
        cursor: onClick ? 'pointer' : 'default',
        transition: 'all 0.25s ease',
        boxShadow: hovered ? '0 8px 32px -8px rgba(59,130,246,0.2)' : '0 2px 16px -4px rgba(0,0,0,0.3)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Subtle gradient top border on hover */}
      {hovered && (
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0, height: 1,
          background: 'linear-gradient(90deg, transparent, rgba(59,130,246,0.5), rgba(139,92,246,0.5), transparent)',
        }} />
      )}

      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12, marginBottom: 16 }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
            <span style={{
              fontSize: 14, fontWeight: 700, color: '#ededee',
              whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
            }}>
              {projectName}
            </span>
            <span style={{
              fontSize: 10, fontWeight: 600,
              padding: '2px 7px', borderRadius: 6,
              background: statusConfig.bg, color: statusConfig.color,
              flexShrink: 0,
            }}>
              {statusConfig.label}
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <svg width="11" height="11" viewBox="0 0 11 11" fill="none" style={{ color: '#8b8b9d' }}>
              <rect x="1" y="2" width="9" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.2"/>
              <path d="M4 1V3M7 1V3M1 5H10" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
            </svg>
            <span style={{ fontSize: 11, color: '#8b8b9d' }}>{date}</span>
          </div>
        </div>

        {/* Mini Score Ring */}
        <div style={{ position: 'relative', width: 52, height: 52, flexShrink: 0 }}>
          <svg width="52" height="52" style={{ transform: 'rotate(-90deg)' }}>
            <circle cx="26" cy="26" r={r} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="4"/>
            <circle
              cx="26" cy="26" r={r} fill="none"
              stroke={scoreColor} strokeWidth="4"
              strokeDasharray={circ} strokeDashoffset={offset}
              strokeLinecap="round"
              style={{ transition: 'stroke-dashoffset 1.2s cubic-bezier(.16,1,.3,1)' }}
            />
          </svg>
          <div style={{
            position: 'absolute', inset: 0,
            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
          }}>
            <span style={{ fontSize: 14, fontWeight: 800, color: '#ededee', letterSpacing: '-0.5px', lineHeight: 1 }}>{score}</span>
          </div>
        </div>
      </div>

      {/* Tags */}
      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 16 }}>
        {tags.map(tag => (
          <span key={tag} style={{
            fontSize: 10, fontWeight: 600,
            padding: '3px 8px', borderRadius: 6,
            background: 'rgba(255,255,255,0.05)',
            border: '1px solid rgba(255,255,255,0.08)',
            color: '#8b8b9d',
          }}>
            {tag}
          </span>
        ))}
      </div>

      {/* Mini metrics */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        {metrics.slice(0, 3).map(m => {
          const mColor = m.score >= 7 ? '#30d158' : m.score >= 4 ? '#ff9f0a' : '#ff453a';
          return (
            <div key={m.label} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span style={{ fontSize: 11, color: '#8b8b9d', width: 130, flexShrink: 0 }}>{m.label}</span>
              <div style={{ flex: 1, height: 3, background: 'rgba(255,255,255,0.06)', borderRadius: 2, overflow: 'hidden' }}>
                <div style={{ height: '100%', width: `${m.score * 10}%`, background: mColor, borderRadius: 2, transition: 'width 0.8s ease' }} />
              </div>
              <span style={{ fontSize: 11, fontWeight: 600, color: '#ededee', width: 24, textAlign: 'right' }}>{m.score}</span>
            </div>
          );
        })}
      </div>

      {/* Footer */}
      <div style={{ marginTop: 16, paddingTop: 14, borderTop: '1px solid rgba(255,255,255,0.06)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontSize: 11, color: scoreColor, fontWeight: 600 }}>
          {score >= 70 ? '● Высокий потенциал' : score >= 45 ? '● Средний потенциал' : '● Низкий потенциал'}
        </span>
        {onClick && (
          <button style={{
            fontSize: 11, color: '#60a5fa', background: 'none', border: 'none', cursor: 'pointer',
            fontWeight: 600, display: 'flex', alignItems: 'center', gap: 4,
          }}>
            Открыть →
          </button>
        )}
      </div>
    </div>
  );
}