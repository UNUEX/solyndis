// ── MAIN PAGE — Solyndis Venture System (Enhanced) ───────────────────────────
'use client';

import { useState, useEffect } from 'react';
import { StartupInput, EvaluationResponse } from '@/types';
import AppLayout from './components/AppLayout';

// ─────────────────────────────────────────────
// DESIGN TOKENS
// ─────────────────────────────────────────────
const T = {
  bg: '#000000',
  bgSurface: '#0a0a0a',
  bgCard: '#111111',
  bgCardHover: '#161616',
  bgInput: '#0d0d0d',
  border: 'rgba(255,255,255,0.08)',
  borderFocus: 'rgba(255,255,255,0.24)',
  textPrimary: '#f5f5f7',
  textSecondary: 'rgba(245,245,247,0.56)',
  textTertiary: 'rgba(245,245,247,0.3)',
  accentBlue: '#0a84ff',
  accentGreen: '#30d158',
  accentAmber: '#ff9f0a',
  accentRed: '#ff453a',
  accentPurple: '#bf5af2',
  accentCyan: '#32ade6',
};

// ─────────────────────────────────────────────
// TYPES
// ─────────────────────────────────────────────
interface ClarifyingQuestion {
  id: string;
  question: string;
  why: string;
  category: string;
}

interface DevilChallenge {
  target: string;
  claim: string;
  challenge: string;
  severity: 'HIGH' | 'MEDIUM' | 'LOW';
  counterQuestion: string;
}

interface DevilsAdvocate {
  challenges: DevilChallenge[];
  adjustedScoreSuggestion: number;
  keyBlindSpot: string;
}

// ─────────────────────────────────────────────
// ICONS
// ─────────────────────────────────────────────
const Icon = {
  Logo: () => (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <path d="M10 2L3 6.5V13.5L10 18L17 13.5V6.5L10 2Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
      <path d="M10 2L10 18" stroke="currentColor" strokeWidth="1.5"/>
      <path d="M3 6.5L17 13.5" stroke="currentColor" strokeWidth="1.5"/>
      <path d="M17 6.5L3 13.5" stroke="currentColor" strokeWidth="1.5"/>
    </svg>
  ),
  Sparkle: () => (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
      <path d="M7 1L8.5 5.5L13 7L8.5 8.5L7 13L5.5 8.5L1 7L5.5 5.5L7 1Z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round"/>
    </svg>
  ),
  Arrow: () => (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
      <path d="M2 7H12M8 3L12 7L8 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  Back: () => (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d="M10 3L5 8L10 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  Warning: () => (
    <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
      <path d="M6.5 1.5L11.5 10.5H1.5L6.5 1.5Z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round"/>
      <path d="M6.5 5.5V7.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
      <circle cx="6.5" cy="9" r="0.6" fill="currentColor"/>
    </svg>
  ),
  Chart: () => (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
      <rect x="1" y="8" width="3" height="5" rx="0.5" stroke="currentColor" strokeWidth="1.2"/>
      <rect x="5.5" y="5" width="3" height="8" rx="0.5" stroke="currentColor" strokeWidth="1.2"/>
      <rect x="10" y="2" width="3" height="11" rx="0.5" stroke="currentColor" strokeWidth="1.2"/>
    </svg>
  ),
  Map: () => (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
      <polyline points="1,3 5,1 9,3 13,1 13,11 9,13 5,11 1,13" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round"/>
      <line x1="5" y1="1" x2="5" y2="11" stroke="currentColor" strokeWidth="1.2"/>
      <line x1="9" y1="3" x2="9" y2="13" stroke="currentColor" strokeWidth="1.2"/>
    </svg>
  ),
  Target: () => (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
      <circle cx="7" cy="7" r="6" stroke="currentColor" strokeWidth="1.2"/>
      <circle cx="7" cy="7" r="3.5" stroke="currentColor" strokeWidth="1.2"/>
      <circle cx="7" cy="7" r="1" fill="currentColor"/>
    </svg>
  ),
  Shield: () => (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
      <path d="M7 1L2 3.5V7C2 10 7 13 7 13C7 13 12 10 12 7V3.5L7 1Z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round"/>
    </svg>
  ),
  Dollar: () => (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
      <path d="M7 1V13M10 4H5.5C4.12 4 3 5.12 3 6.5C3 7.88 4.12 9 5.5 9H8.5C9.88 9 11 10.12 11 11.5C11 12.88 9.88 14 8.5 14" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
    </svg>
  ),
  Globe: () => (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
      <circle cx="7" cy="7" r="6" stroke="currentColor" strokeWidth="1.2"/>
      <path d="M7 1C7 1 5 4 5 7C5 10 7 13 7 13C7 13 9 10 9 7C9 4 7 1 7 1Z" stroke="currentColor" strokeWidth="1.2"/>
      <path d="M1 7H13" stroke="currentColor" strokeWidth="1.2"/>
    </svg>
  ),
  Eye: () => (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
      <path d="M1 7C1 7 3.5 2 7 2C10.5 2 13 7 13 7C13 7 10.5 12 7 12C3.5 12 1 7 1 7Z" stroke="currentColor" strokeWidth="1.2"/>
      <circle cx="7" cy="7" r="2" stroke="currentColor" strokeWidth="1.2"/>
    </svg>
  ),
  Rocket: () => (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
      <path d="M7 1C7 1 11 3 11 7L9 9H5L3 7C3 3 7 1 7 1Z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round"/>
      <path d="M5 9L4 13L7 11L10 13L9 9" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round"/>
      <circle cx="7" cy="6" r="1" fill="currentColor"/>
    </svg>
  ),
  Devil: () => (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
      <circle cx="7" cy="8" r="5" stroke="currentColor" strokeWidth="1.2"/>
      <path d="M4 3L2 1M10 3L12 1" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
      <circle cx="5.5" cy="7.5" r="0.8" fill="currentColor"/>
      <circle cx="8.5" cy="7.5" r="0.8" fill="currentColor"/>
      <path d="M5 10C5 10 5.8 11 7 11C8.2 11 9 10 9 10" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
    </svg>
  ),
  Question: () => (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
      <circle cx="7" cy="7" r="6" stroke="currentColor" strokeWidth="1.2"/>
      <path d="M5.5 5.5C5.5 4.67 6.17 4 7 4C7.83 4 8.5 4.67 8.5 5.5C8.5 6.33 7 7 7 8" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
      <circle cx="7" cy="10" r="0.6" fill="currentColor"/>
    </svg>
  ),
  Delta: () => (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
      <path d="M7 2L13 12H1L7 2Z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round"/>
    </svg>
  ),
};

// ─────────────────────────────────────────────
// VERDICT CONFIG
// ─────────────────────────────────────────────
const VERDICT_CONFIG = {
  STRONG_INTEREST: { label: 'Сильный интерес', color: T.accentGreen, emoji: '🚀' },
  CONSIDER:        { label: 'Рассмотреть', color: T.accentAmber, emoji: '🔍' },
  PASS:            { label: 'Не инвестировать', color: T.accentRed, emoji: '⛔' },
  DECLINE:         { label: 'Отклонить', color: T.accentRed, emoji: '❌' },
};

const SEVERITY_CONFIG = {
  HIGH:   { color: T.accentRed,   bg: 'rgba(255,69,58,0.12)',   label: 'Высокий' },
  MEDIUM: { color: T.accentAmber, bg: 'rgba(255,159,10,0.12)',  label: 'Средний' },
  LOW:    { color: T.accentGreen, bg: 'rgba(48,209,88,0.12)',   label: 'Низкий' },
};

const METRIC_LABELS: Record<string, { label: string; description: string }> = {
  problemSolutionFit:    { label: 'Problem-Solution Fit',    description: 'Насколько решение закрывает реальную боль' },
  marketPotential:       { label: 'Market Potential',        description: 'Размер и рост целевого рынка' },
  teamFounderFit:        { label: 'Founder-Market Fit',      description: 'Опыт и экспертиза команды' },
  businessModel:         { label: 'Business Model',          description: 'Ясность и устойчивость модели монетизации' },
  competitiveAdvantage:  { label: 'Competitive Advantage',   description: 'Дифференциация и защитный ров' },
  tractionSignals:       { label: 'Traction Signals',        description: 'Доказательства спроса и ранние метрики' },
  executionRisk:         { label: 'Execution Risk',          description: 'Риск реализации (ниже = лучше)' },
  exitPotential:         { label: 'Exit Potential',          description: 'Потенциал выхода: M&A, IPO, стратег' },
};

const CATEGORY_LABELS: Record<string, string> = {
  traction: '📈 Трекшн',
  team: '👥 Команда',
  market: '🌍 Рынок',
  business_model: '💼 Бизнес-модель',
  competition: '⚔️ Конкуренция',
};

// ─────────────────────────────────────────────
// SHARED COMPONENTS
// ─────────────────────────────────────────────
function Badge({ children, color = T.accentBlue }: { children: React.ReactNode; color?: string }) {
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 5,
      fontSize: 11, fontWeight: 600, letterSpacing: '0.04em',
      padding: '3px 9px', borderRadius: 20,
      background: color + '15', color, border: `1px solid ${color}28`,
    }}>{children}</span>
  );
}

function Card({ children, style }: { children: React.ReactNode; style?: React.CSSProperties }) {
  return (
    <div style={{ background: T.bgCard, border: `1px solid ${T.border}`, borderRadius: 16, ...style }}>
      {children}
    </div>
  );
}

function SectionHeader({ icon, title, subtitle, color = T.accentBlue }: {
  icon: React.ReactNode; title: string; subtitle?: string; color?: string;
}) {
  return (
    <div style={{ padding: '16px 20px', borderBottom: `1px solid ${T.border}`, display: 'flex', alignItems: 'center', gap: 10 }}>
      <div style={{ width: 30, height: 30, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', background: color + '14', color }}>
        {icon}
      </div>
      <div>
        <p style={{ fontSize: 13, fontWeight: 600, color: T.textPrimary, margin: 0 }}>{title}</p>
        {subtitle && <p style={{ fontSize: 11, color: T.textTertiary, margin: 0 }}>{subtitle}</p>}
      </div>
    </div>
  );
}

const inputStyle: React.CSSProperties = {
  width: '100%', padding: '12px 14px',
  background: T.bgInput, border: `1px solid ${T.border}`,
  borderRadius: 10, color: T.textPrimary, fontSize: 14, lineHeight: 1.5,
  outline: 'none', transition: 'border-color 0.15s ease', boxSizing: 'border-box',
};

const labelStyle: React.CSSProperties = {
  display: 'block', fontSize: 11, fontWeight: 600, color: T.textTertiary,
  textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 7,
};

function Select({ value, onChange, options }: {
  value: string; onChange: (v: string) => void; options: { value: string; label: string }[];
}) {
  return (
    <div style={{ position: 'relative' }}>
      <select value={value} onChange={(e) => onChange(e.target.value)}
        style={{ ...inputStyle, appearance: 'none', cursor: 'pointer', paddingRight: 36 }}
        onFocus={(e) => { e.target.style.borderColor = T.borderFocus; }}
        onBlur={(e) => { e.target.style.borderColor = T.border; }}
      >
        {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
      <div style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: T.textTertiary }}>
        <svg width="10" height="6" viewBox="0 0 10 6" fill="none">
          <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// SCORE RING
// ─────────────────────────────────────────────
function ScoreRing({ score }: { score: number }) {
  const r = 52;
  const circ = 2 * Math.PI * r;
  const offset = circ - (score / 100) * circ;
  const color = score >= 70 ? T.accentGreen : score >= 45 ? T.accentAmber : T.accentRed;
  const label = score >= 70 ? 'Высокий' : score >= 45 ? 'Средний' : 'Низкий';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
      <div style={{ position: 'relative', width: 128, height: 128 }}>
        <svg width="128" height="128" style={{ transform: 'rotate(-90deg)' }}>
          <circle cx="64" cy="64" r={r} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="8"/>
          <circle cx="64" cy="64" r={r} fill="none" stroke={color} strokeWidth="8"
            strokeDasharray={circ} strokeDashoffset={offset} strokeLinecap="round"
            style={{ transition: 'stroke-dashoffset 1.4s cubic-bezier(.16,1,.3,1)' }}
          />
        </svg>
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          <span style={{ fontSize: 30, fontWeight: 700, color: T.textPrimary, letterSpacing: '-1.5px', lineHeight: 1 }}>{score}</span>
          <span style={{ fontSize: 10, color: T.textTertiary, fontWeight: 500, letterSpacing: '0.08em', textTransform: 'uppercase', marginTop: 2 }}>Score</span>
        </div>
      </div>
      <span style={{
        fontSize: 11, fontWeight: 600, letterSpacing: '0.06em',
        padding: '3px 10px', borderRadius: 20,
        background: color + '18', color, border: `1px solid ${color}30`,
      }}>{label} потенциал</span>
    </div>
  );
}

// ─────────────────────────────────────────────
// METRIC ROW — now with confidence bar
// ─────────────────────────────────────────────
function MetricRow({ metricKey, data, delay, prevScore }: {
  metricKey: string;
  data: { score: number; confidence?: number; rationale?: string } | number;
  delay: number;
  prevScore?: number;
}) {
  const [animated, setAnimated] = useState(false);
  const [hovered, setHovered] = useState(false);
  useEffect(() => { const t = setTimeout(() => setAnimated(true), delay); return () => clearTimeout(t); }, [delay]);

  const score = typeof data === 'number' ? data : data.score;
  const confidence = typeof data === 'number' ? undefined : data.confidence;
  const rationale = typeof data === 'number' ? undefined : data.rationale;

  const color = score >= 7 ? T.accentGreen : score >= 4 ? T.accentAmber : T.accentRed;
  const meta = METRIC_LABELS[metricKey] || { label: metricKey, description: '' };

  const delta = prevScore !== undefined ? score - prevScore : null;

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        padding: '13px 0',
        borderBottom: `1px solid ${T.border}`,
        background: hovered ? 'rgba(255,255,255,0.015)' : 'transparent',
        transition: 'background 0.15s', borderRadius: 4,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
        <div style={{ width: 200, flexShrink: 0 }}>
          <span style={{ fontSize: 13, color: T.textSecondary, display: 'block', lineHeight: 1 }}>{meta.label}</span>
          {hovered && <span style={{ fontSize: 10, color: T.textTertiary, display: 'block', marginTop: 2 }}>{meta.description}</span>}
        </div>
        <div style={{ flex: 1, height: 4, background: 'rgba(255,255,255,0.06)', borderRadius: 2, overflow: 'hidden' }}>
          <div style={{
            height: '100%', borderRadius: 2, background: color,
            width: animated ? `${(score / 10) * 100}%` : '0%',
            transition: 'width 1s cubic-bezier(.16,1,.3,1)',
          }}/>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexShrink: 0 }}>
          <span style={{ fontSize: 15, fontWeight: 700, color, width: 20, textAlign: 'right' }}>{score}</span>
          <span style={{ fontSize: 10, color: T.textTertiary }}>/10</span>
          {/* Delta badge */}
          {delta !== null && delta !== 0 && (
            <span style={{
              fontSize: 10, fontWeight: 700,
              color: delta > 0 ? T.accentGreen : T.accentRed,
              padding: '1px 5px', borderRadius: 4,
              background: delta > 0 ? 'rgba(48,209,88,0.1)' : 'rgba(255,69,58,0.1)',
            }}>
              {delta > 0 ? '+' : ''}{delta}
            </span>
          )}
        </div>
      </div>

      {/* Confidence row */}
      {confidence !== undefined && (
        <div style={{ marginTop: 6, display: 'flex', alignItems: 'center', gap: 8, paddingLeft: 0 }}>
          <span style={{ fontSize: 10, color: T.textTertiary, width: 200, flexShrink: 0 }}>
            Уверенность источника
          </span>
          <div style={{ flex: 1, height: 2, background: 'rgba(255,255,255,0.04)', borderRadius: 1, overflow: 'hidden' }}>
            <div style={{
              height: '100%',
              width: animated ? `${confidence}%` : '0%',
              background: confidence >= 60 ? T.accentCyan : confidence >= 35 ? T.accentAmber : T.accentRed,
              borderRadius: 1,
              transition: 'width 1.2s cubic-bezier(.16,1,.3,1)',
              opacity: 0.7,
            }}/>
          </div>
          <span style={{
            fontSize: 10, fontWeight: 600,
            color: confidence >= 60 ? T.accentCyan : confidence >= 35 ? T.accentAmber : T.accentRed,
            width: 32, textAlign: 'right', flexShrink: 0, opacity: 0.8,
          }}>{confidence}%</span>
        </div>
      )}

      {/* Rationale (visible on hover) */}
      {hovered && rationale && (
        <div style={{
          marginTop: 6, fontSize: 11, color: T.textTertiary,
          fontStyle: 'italic',
          borderLeft: `2px solid ${color}30`, paddingLeft: 8,
        }}>
          {rationale}
        </div>
      )}
    </div>
  );
}

// ─────────────────────────────────────────────
// CLARIFYING QUESTIONS STEP
// ─────────────────────────────────────────────
function ClarifyingQuestionsStep({
  questions,
  onSubmit,
  onSkip,
}: {
  questions: ClarifyingQuestion[];
  onSubmit: (answers: Record<string, string>) => void;
  onSkip: () => void;
}) {
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const filledCount = Object.values(answers).filter(v => v.trim().length > 0).length;

  return (
    <div style={{ maxWidth: 720, margin: '0 auto' }}>
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: 32 }}>
        <Badge color={T.accentPurple}>
          <Icon.Question />
          Уточняющие вопросы
        </Badge>
        <h2 style={{
          fontSize: 24, fontWeight: 700, color: T.textPrimary,
          margin: '12px 0 8px', letterSpacing: '-0.5px',
        }}>
          Несколько вопросов перед анализом
        </h2>
        <p style={{ fontSize: 14, color: T.textTertiary, margin: 0, lineHeight: 1.6 }}>
          Ответы повысят точность оценки. Пропустить можно — но качество анализа снизится.
        </p>
      </div>

      {/* Questions */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 24 }}>
        {questions.map((q, i) => (
          <Card key={q.id} style={{ padding: '20px 24px' }}>
            <div style={{ display: 'flex', gap: 12, marginBottom: 12 }}>
              <div style={{
                width: 28, height: 28, borderRadius: 8, flexShrink: 0,
                background: `${T.accentPurple}18`, color: T.accentPurple,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 12, fontWeight: 700,
              }}>
                {i + 1}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                  <span style={{ fontSize: 11, color: T.accentPurple, fontWeight: 600 }}>
                    {CATEGORY_LABELS[q.category] || q.category}
                  </span>
                </div>
                <p style={{ fontSize: 14, color: T.textPrimary, margin: '0 0 6px', fontWeight: 500, lineHeight: 1.5 }}>
                  {q.question}
                </p>
                <p style={{ fontSize: 11, color: T.textTertiary, margin: '0 0 12px', lineHeight: 1.5 }}>
                  💡 {q.why}
                </p>
                <textarea
                  rows={2}
                  placeholder="Ваш ответ..."
                  value={answers[q.id] || ''}
                  onChange={e => setAnswers(prev => ({ ...prev, [q.id]: e.target.value }))}
                  style={{
                    ...inputStyle, resize: 'none',
                    fontSize: 13,
                    borderColor: answers[q.id]?.trim() ? T.accentPurple + '50' : T.border,
                  }}
                  onFocus={e => { e.target.style.borderColor = T.accentPurple + '80'; }}
                  onBlur={e => { e.target.style.borderColor = answers[e.target.value.trim() ? 'id' : ''] ? T.accentPurple + '50' : T.border; }}
                />
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Progress */}
      <div style={{ marginBottom: 20 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
          <span style={{ fontSize: 11, color: T.textTertiary }}>Отвечено: {filledCount}/{questions.length}</span>
          <span style={{ fontSize: 11, color: filledCount === questions.length ? T.accentGreen : T.textTertiary }}>
            {filledCount === questions.length ? '✓ Все вопросы заполнены' : 'Можно заполнить не все'}
          </span>
        </div>
        <div style={{ height: 3, background: 'rgba(255,255,255,0.06)', borderRadius: 2, overflow: 'hidden' }}>
          <div style={{
            height: '100%',
            width: `${(filledCount / questions.length) * 100}%`,
            background: `linear-gradient(90deg, ${T.accentPurple}, ${T.accentBlue})`,
            borderRadius: 2, transition: 'width 0.3s ease',
          }}/>
        </div>
      </div>

      {/* Actions */}
      <div style={{ display: 'flex', gap: 10 }}>
        <button
          onClick={onSkip}
          style={{
            flex: '0 0 auto', padding: '13px 20px', borderRadius: 12, border: `1px solid ${T.border}`,
            background: 'transparent', color: T.textTertiary, fontSize: 13, fontWeight: 500, cursor: 'pointer',
            transition: 'all 0.15s',
          }}
          onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = T.textPrimary; }}
          onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = T.textTertiary; }}
        >
          Пропустить
        </button>
        <button
          onClick={() => onSubmit(answers)}
          style={{
            flex: 1, padding: '13px', borderRadius: 12, border: 'none', cursor: 'pointer',
            background: 'linear-gradient(135deg, #bf5af2 0%, #0a84ff 100%)',
            color: 'white', fontSize: 14, fontWeight: 600,
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
            boxShadow: '0 2px 32px -8px rgba(191,90,242,0.5)',
          }}
        >
          <Icon.Sparkle />
          Запустить Due Diligence
          {filledCount > 0 && <span style={{ fontSize: 11, opacity: 0.8 }}>· с {filledCount} ответами</span>}
          <Icon.Arrow />
        </button>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// DEVIL'S ADVOCATE PANEL
// ─────────────────────────────────────────────
function DevilsAdvocatePanel({ data, mainScore }: { data: DevilsAdvocate; mainScore: number }) {
  const [expanded, setExpanded] = useState(false);
  const scoreDiff = data.adjustedScoreSuggestion - mainScore;

  return (
    <Card style={{ border: `1px solid rgba(255,69,58,0.2)`, background: 'rgba(255,69,58,0.03)' }}>
      {/* Header - always visible */}
      <button
        onClick={() => setExpanded(!expanded)}
        style={{
          width: '100%', padding: '16px 20px', background: 'transparent', border: 'none',
          cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 12, textAlign: 'left',
        }}
      >
        <div style={{
          width: 32, height: 32, borderRadius: 8, flexShrink: 0,
          background: 'rgba(255,69,58,0.12)', color: T.accentRed,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <Icon.Devil />
        </div>
        <div style={{ flex: 1 }}>
          <p style={{ fontSize: 13, fontWeight: 600, color: T.textPrimary, margin: 0 }}>
            Адвокат дьявола
          </p>
          <p style={{ fontSize: 11, color: T.textTertiary, margin: 0 }}>
            {data.challenges.length} возражений · скептичный взгляд на анализ
          </p>
        </div>
        {scoreDiff !== 0 && (
          <span style={{
            fontSize: 11, fontWeight: 700,
            padding: '3px 8px', borderRadius: 6,
            background: scoreDiff < 0 ? 'rgba(255,69,58,0.1)' : 'rgba(48,209,88,0.1)',
            color: scoreDiff < 0 ? T.accentRed : T.accentGreen,
            border: `1px solid ${scoreDiff < 0 ? T.accentRed : T.accentGreen}30`,
          }}>
            Скептик: {data.adjustedScoreSuggestion}/100 ({scoreDiff > 0 ? '+' : ''}{scoreDiff})
          </span>
        )}
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none"
          style={{ color: T.textTertiary, transform: expanded ? 'rotate(180deg)' : 'rotate(0)', transition: 'transform 0.2s', flexShrink: 0 }}>
          <path d="M2 4L6 8L10 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>

      {/* Key blind spot - always visible */}
      <div style={{
        margin: '0 20px 16px',
        padding: '10px 14px',
        background: 'rgba(255,69,58,0.06)',
        borderRadius: 8,
        border: `1px solid rgba(255,69,58,0.15)`,
      }}>
        <span style={{ fontSize: 10, fontWeight: 600, color: T.accentRed, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
          Главный слепой угол:
        </span>
        <p style={{ fontSize: 12, color: T.textSecondary, margin: '4px 0 0', lineHeight: 1.5 }}>
          {data.keyBlindSpot}
        </p>
      </div>

      {/* Expanded challenges */}
      {expanded && (
        <div style={{ padding: '0 20px 20px', display: 'flex', flexDirection: 'column', gap: 10 }}>
          {data.challenges.map((challenge, i) => {
            const sev = SEVERITY_CONFIG[challenge.severity] || SEVERITY_CONFIG.MEDIUM;
            return (
              <div key={i} style={{
                padding: '14px',
                background: 'rgba(255,255,255,0.02)',
                borderRadius: 10,
                border: `1px solid ${sev.color}18`,
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                  <span style={{
                    fontSize: 10, fontWeight: 600, padding: '2px 7px', borderRadius: 5,
                    background: sev.bg, color: sev.color,
                  }}>{sev.label}</span>
                  {challenge.target !== 'general' && (
                    <span style={{ fontSize: 11, color: T.textTertiary }}>
                      → {METRIC_LABELS[challenge.target]?.label || challenge.target}
                    </span>
                  )}
                </div>
                <p style={{ fontSize: 12, color: T.textSecondary, margin: '0 0 4px', lineHeight: 1.5 }}>
                  ⚔️ {challenge.challenge}
                </p>
                <p style={{ fontSize: 11, color: T.textTertiary, margin: '6px 0 0', lineHeight: 1.5, fontStyle: 'italic' }}>
                  «{challenge.counterQuestion}»
                </p>
              </div>
            );
          })}
        </div>
      )}
    </Card>
  );
}

// ─────────────────────────────────────────────
// DELTA PANEL (comparison with prev analysis)
// ─────────────────────────────────────────────
function DeltaPanel({ current, previous }: { current: EvaluationResponse; previous: EvaluationResponse }) {
  const scoreDelta = current.finalScore - previous.finalScore;

  const getCurrentScore = (key: string) => {
    const val = (current.breakdown as any)?.[key];
    return typeof val === 'object' ? val?.score : val;
  };
  const getPrevScore = (key: string) => {
    const val = (previous.breakdown as any)?.[key];
    return typeof val === 'object' ? val?.score : val;
  };

  const changed = Object.keys(METRIC_LABELS).filter(k => {
    const c = getCurrentScore(k);
    const p = getPrevScore(k);
    return c !== undefined && p !== undefined && c !== p;
  });

  if (changed.length === 0 && scoreDelta === 0) return null;

  return (
    <Card style={{ border: `1px solid ${T.accentCyan}20`, background: `${T.accentCyan}04` }}>
      <div style={{ padding: '14px 20px', borderBottom: `1px solid ${T.border}`, display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{ width: 30, height: 30, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', background: `${T.accentCyan}14`, color: T.accentCyan }}>
          <Icon.Delta />
        </div>
        <div>
          <p style={{ fontSize: 13, fontWeight: 600, color: T.textPrimary, margin: 0 }}>Сравнение с предыдущим анализом</p>
          <p style={{ fontSize: 11, color: T.textTertiary, margin: 0 }}>
            Итоговый скор {scoreDelta > 0 ? '+' : ''}{scoreDelta} пунктов · {changed.length} метрик изменилось
          </p>
        </div>
        <div style={{ marginLeft: 'auto' }}>
          <span style={{
            fontSize: 18, fontWeight: 800,
            color: scoreDelta > 0 ? T.accentGreen : scoreDelta < 0 ? T.accentRed : T.textTertiary,
          }}>
            {scoreDelta > 0 ? '↑' : scoreDelta < 0 ? '↓' : '='}
            {scoreDelta > 0 ? '+' : ''}{scoreDelta}
          </span>
        </div>
      </div>
      <div style={{ padding: '14px 20px', display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        {changed.map(key => {
          const delta = getCurrentScore(key) - getPrevScore(key);
          return (
            <div key={key} style={{
              display: 'flex', alignItems: 'center', gap: 6,
              padding: '5px 10px', borderRadius: 7,
              background: delta > 0 ? 'rgba(48,209,88,0.06)' : 'rgba(255,69,58,0.06)',
              border: `1px solid ${delta > 0 ? T.accentGreen : T.accentRed}20`,
            }}>
              <span style={{ fontSize: 11, color: T.textSecondary }}>{METRIC_LABELS[key]?.label}</span>
              <span style={{
                fontSize: 11, fontWeight: 700,
                color: delta > 0 ? T.accentGreen : T.accentRed,
              }}>
                {delta > 0 ? '+' : ''}{delta}
              </span>
            </div>
          );
        })}
      </div>
    </Card>
  );
}

// ─────────────────────────────────────────────
// LOADING SCREEN
// ─────────────────────────────────────────────
function LoadingScreen({ hasAnswers }: { hasAnswers: boolean }) {
  const steps = [
    'Анализируем размер рынка (TAM/SAM/SOM)...',
    'Оцениваем конкурентную среду...',
    'Рассчитываем unit economics...',
    'Формируем матрицу рисков...',
    hasAnswers ? 'Учитываем ваши уточнения...' : 'Разрабатываем инвестиционный вердикт...',
    'Запускаем проверку адвоката дьявола...',
  ];
  const [step, setStep] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const stepInterval = setInterval(() => setStep(s => (s + 1) % steps.length), 1800);
    const progressInterval = setInterval(() => setProgress(p => Math.min(p + Math.random() * 3, 92)), 200);
    return () => { clearInterval(stepInterval); clearInterval(progressInterval); };
  }, []);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '62vh', gap: 32 }}>
      <div style={{ position: 'relative', width: 72, height: 72 }}>
        <svg width="72" height="72" viewBox="0 0 72 72" style={{ transform: 'rotate(-90deg)' }}>
          <circle cx="36" cy="36" r="30" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="3"/>
          <circle cx="36" cy="36" r="30" fill="none" stroke={T.accentBlue} strokeWidth="3"
            strokeDasharray="188" strokeDashoffset="47" strokeLinecap="round"
            style={{ animation: 'spin 1.2s linear infinite', transformOrigin: 'center' }}/>
        </svg>
        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', color: T.accentBlue }}>
          <Icon.Sparkle />
        </div>
      </div>

      <div style={{ textAlign: 'center', maxWidth: 380 }}>
        <p style={{ fontSize: 18, fontWeight: 600, color: T.textPrimary, margin: '0 0 8px', letterSpacing: '-0.3px' }}>
          Due Diligence в процессе
        </p>
        <p key={step} style={{ fontSize: 13, color: T.textTertiary, margin: '0 0 24px', animation: 'fadeIn 0.4s ease' }}>
          {steps[step]}
        </p>

        <div style={{ width: 280, height: 3, background: 'rgba(255,255,255,0.06)', borderRadius: 2, overflow: 'hidden', margin: '0 auto' }}>
          <div style={{
            height: '100%', background: `linear-gradient(90deg, ${T.accentBlue}, ${T.accentPurple})`,
            borderRadius: 2, width: `${progress}%`, transition: 'width 0.3s ease',
          }}/>
        </div>
        <p style={{ fontSize: 11, color: T.textTertiary, marginTop: 8 }}>{Math.round(progress)}%</p>
      </div>

      {hasAnswers && (
        <div style={{
          padding: '8px 16px', borderRadius: 20,
          background: `${T.accentPurple}10`, border: `1px solid ${T.accentPurple}25`,
          fontSize: 11, color: T.accentPurple, fontWeight: 500,
        }}>
          ✓ Ваши уточнения учтены в анализе
        </div>
      )}

      <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', justifyContent: 'center' }}>
        {['TAM/SAM/SOM', 'Unit Economics', 'Risk Matrix', 'Devil\'s Advocate'].map((label, i) => (
          <span key={label} style={{
            fontSize: 11, color: i <= step ? T.accentBlue : T.textTertiary,
            padding: '4px 10px', borderRadius: 12,
            border: `1px solid ${i <= step ? T.accentBlue + '40' : T.border}`,
            background: i <= step ? T.accentBlue + '10' : 'transparent',
            transition: 'all 0.3s ease',
          }}>
            {i <= step ? '✓ ' : ''}{label}
          </span>
        ))}
      </div>

      <style>{`
        @keyframes spin { to { stroke-dashoffset: -188; } }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(4px); } to { opacity: 1; transform: translateY(0); } }
      `}</style>
    </div>
  );
}

// ─────────────────────────────────────────────
// REPORT CARD
// ─────────────────────────────────────────────
function ReportCard({ data, previousData }: { data: EvaluationResponse & { devilsAdvocate?: DevilsAdvocate }; previousData?: EvaluationResponse }) {
  const [tab, setTab] = useState<'overview' | 'metrics' | 'market' | 'risks' | 'roadmap' | 'advice'>('overview');

  const verdict = data.investmentVerdict
    ? VERDICT_CONFIG[data.investmentVerdict] || VERDICT_CONFIG.CONSIDER
    : VERDICT_CONFIG.CONSIDER;

  const tabs = [
    { id: 'overview' as const, label: 'Обзор',    icon: <Icon.Eye /> },
    { id: 'metrics'  as const, label: 'Метрики',  icon: <Icon.Chart /> },
    { id: 'market'   as const, label: 'Рынок',    icon: <Icon.Globe /> },
    { id: 'risks'    as const, label: 'Риски',    icon: <Icon.Shield /> },
    { id: 'roadmap'  as const, label: 'Роадмап',  icon: <Icon.Map /> },
    { id: 'advice'   as const, label: 'Советы',   icon: <Icon.Rocket /> },
  ];

  // Helper to get score value from either old format (number) or new format ({score, confidence})
  const getScore = (val: any): number => typeof val === 'object' ? val?.score ?? 0 : val ?? 0;
  const getPrevScore = (key: string): number | undefined => {
    if (!previousData?.breakdown) return undefined;
    const val = (previousData.breakdown as any)[key];
    return typeof val === 'object' ? val?.score : val;
  };

  return (
    <div style={{ maxWidth: 900, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 16 }}>

      {/* Delta tracker */}
      {previousData && <DeltaPanel current={data} previous={previousData} />}

      {/* ── HERO ── */}
      <Card style={{ padding: '28px 32px', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: -80, right: -80, width: 240, height: 240, borderRadius: '50%', background: 'radial-gradient(circle, rgba(10,132,255,0.07) 0%, transparent 70%)', pointerEvents: 'none' }}/>
        <div style={{ position: 'absolute', bottom: -60, left: -60, width: 200, height: 200, borderRadius: '50%', background: 'radial-gradient(circle, rgba(48,209,88,0.05) 0%, transparent 70%)', pointerEvents: 'none' }}/>

        <div style={{ display: 'flex', gap: 32, alignItems: 'center', flexWrap: 'wrap', position: 'relative' }}>
          <ScoreRing score={data.finalScore} />
          <div style={{ flex: 1, minWidth: 240 }}>
            <div style={{ display: 'flex', gap: 8, marginBottom: 12, flexWrap: 'wrap' }}>
              <Badge color={T.accentBlue}>
                <span style={{ width: 5, height: 5, borderRadius: '50%', background: T.accentBlue, display: 'inline-block', animation: 'pulse 2s ease-in-out infinite' }}/>
                Solyndis AI · Due Diligence
              </Badge>
              <span style={{
                display: 'inline-flex', alignItems: 'center', gap: 5,
                fontSize: 12, fontWeight: 700, padding: '3px 10px', borderRadius: 20,
                background: verdict.color + '15', color: verdict.color, border: `1px solid ${verdict.color}30`,
              }}>
                {verdict.emoji} {verdict.label}
              </span>
            </div>
            <h2 style={{ fontSize: 21, fontWeight: 700, color: T.textPrimary, margin: '0 0 10px', letterSpacing: '-0.5px' }}>
              Инвестиционный вердикт
            </h2>
            <p style={{ fontSize: 14, color: T.textSecondary, lineHeight: 1.7, margin: '0 0 18px', maxWidth: 500 }}>
              {data.summary}
            </p>

            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {[
                { label: 'P-S Fit',  key: 'problemSolutionFit' },
                { label: 'Рынок',    key: 'marketPotential' },
                { label: 'Команда',  key: 'teamFounderFit' },
                { label: 'Трекшн',   key: 'tractionSignals' },
              ].map(s => {
                const val = (data.breakdown as any)?.[s.key];
                const score = getScore(val);
                const conf = typeof val === 'object' ? val?.confidence : undefined;
                return (
                  <div key={s.label} style={{
                    display: 'flex', flexDirection: 'column', gap: 2,
                    padding: '5px 12px', borderRadius: 8,
                    background: 'rgba(255,255,255,0.05)', border: `1px solid ${T.border}`,
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <span style={{ fontSize: 11, color: T.textTertiary }}>{s.label}</span>
                      <span style={{ fontSize: 13, fontWeight: 700, color: score >= 7 ? T.accentGreen : score >= 4 ? T.accentAmber : T.accentRed }}>
                        {score}/10
                      </span>
                    </div>
                    {conf !== undefined && (
                      <div style={{ fontSize: 9, color: T.textTertiary }}>
                        уверенность {conf}%
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </Card>

      {/* Devil's Advocate panel — placed right after hero */}
      {data.devilsAdvocate && (
        <DevilsAdvocatePanel data={data.devilsAdvocate} mainScore={data.finalScore} />
      )}

      {/* ── TABS ── */}
      <div style={{ display: 'flex', gap: 2, padding: 4, background: T.bgCard, border: `1px solid ${T.border}`, borderRadius: 12, alignSelf: 'flex-start', flexWrap: 'wrap' }}>
        {tabs.map(t => (
          <button key={t.id} onClick={() => setTab(t.id)} style={{
            display: 'flex', alignItems: 'center', gap: 6,
            padding: '7px 14px', borderRadius: 9, border: 'none', cursor: 'pointer',
            fontSize: 12, fontWeight: 500, transition: 'all 0.15s ease',
            background: tab === t.id ? 'rgba(255,255,255,0.09)' : 'transparent',
            color: tab === t.id ? T.textPrimary : T.textTertiary,
          }}>
            {t.icon} {t.label}
          </button>
        ))}
      </div>

      {/* ── OVERVIEW TAB ── */}
      {tab === 'overview' && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          <Card style={{ gridColumn: '1 / -1' }}>
            <SectionHeader icon={<Icon.Eye />} title="Взгляд венчурного аналитика" color={T.accentPurple}/>
            <div style={{ padding: '16px 20px' }}>
              <p style={{ fontSize: 14, color: T.textSecondary, lineHeight: 1.75, margin: 0, fontStyle: 'italic', borderLeft: `3px solid ${T.accentPurple}40`, paddingLeft: 16 }}>
                "{data.vcPerspective}"
              </p>
            </div>
          </Card>

          {data.competitiveMatrix && (
            <Card>
              <SectionHeader icon={<Icon.Target />} title="Конкурентный анализ" color={T.accentCyan}/>
              <div style={{ padding: '14px 20px', display: 'flex', flexDirection: 'column', gap: 14 }}>
                <div>
                  <p style={{ fontSize: 10, fontWeight: 600, color: T.textTertiary, textTransform: 'uppercase', letterSpacing: '0.08em', margin: '0 0 6px' }}>Прямые конкуренты</p>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                    {data.competitiveMatrix.directCompetitors?.map((c, i) => (
                      <div key={i} style={{ fontSize: 12, color: T.textSecondary, padding: '5px 10px', background: 'rgba(255,255,255,0.03)', borderRadius: 6, border: `1px solid ${T.border}` }}>{c}</div>
                    ))}
                  </div>
                </div>
                <div>
                  <p style={{ fontSize: 10, fontWeight: 600, color: T.textTertiary, textTransform: 'uppercase', letterSpacing: '0.08em', margin: '0 0 6px' }}>Защитный ров (Moat)</p>
                  <p style={{ fontSize: 12, color: T.accentCyan, margin: 0, padding: '8px 10px', background: T.accentCyan + '0d', borderRadius: 8, border: `1px solid ${T.accentCyan}20` }}>
                    {data.competitiveMatrix.moat}
                  </p>
                </div>
              </div>
            </Card>
          )}

          {data.benchmarks && (
            <Card>
              <SectionHeader icon={<Icon.Globe />} title="Бенчмарки & контекст" color={T.accentGreen}/>
              <div style={{ padding: '14px 20px', display: 'flex', flexDirection: 'column', gap: 12 }}>
                <div>
                  <p style={{ fontSize: 10, fontWeight: 600, color: T.textTertiary, textTransform: 'uppercase', letterSpacing: '0.08em', margin: '0 0 8px' }}>Аналогичные стартапы</p>
                  {data.benchmarks.similarStartups?.map((s, i) => (
                    <div key={i} style={{ fontSize: 12, color: T.textSecondary, padding: '6px 10px', marginBottom: 4, background: 'rgba(255,255,255,0.03)', borderRadius: 6, border: `1px solid ${T.border}`, lineHeight: 1.5 }}>{s}</div>
                  ))}
                </div>
                <div>
                  <p style={{ fontSize: 10, fontWeight: 600, color: T.textTertiary, textTransform: 'uppercase', letterSpacing: '0.08em', margin: '0 0 6px' }}>Контекст Казахстана</p>
                  <p style={{ fontSize: 12, color: T.textSecondary, margin: 0, lineHeight: 1.6 }}>{data.benchmarks.kazakhstanContext}</p>
                </div>
              </div>
            </Card>
          )}
        </div>
      )}

      {/* ── METRICS TAB ── */}
      {tab === 'metrics' && (
        <Card>
          <div style={{ padding: '16px 20px', borderBottom: `1px solid ${T.border}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ width: 30, height: 30, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', background: T.accentBlue + '14', color: T.accentBlue }}>
                <Icon.Chart />
              </div>
              <div>
                <p style={{ fontSize: 13, fontWeight: 600, color: T.textPrimary, margin: 0 }}>Детальные метрики</p>
                <p style={{ fontSize: 11, color: T.textTertiary, margin: 0 }}>8 VC-параметров · тонкая полоска = уверенность источника · наведите для пояснения</p>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 12, fontSize: 11, color: T.textTertiary }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><span style={{ display: 'inline-block', width: 8, height: 8, borderRadius: 2, background: T.accentGreen }}/> 7-10</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><span style={{ display: 'inline-block', width: 8, height: 8, borderRadius: 2, background: T.accentAmber }}/> 4-6</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><span style={{ display: 'inline-block', width: 8, height: 8, borderRadius: 2, background: T.accentRed }}/> 0-3</span>
            </div>
          </div>
          <div style={{ padding: '0 20px 16px' }}>
            {data.breakdown && Object.entries(data.breakdown).map(([key, val], i) => (
              <MetricRow
                key={key}
                metricKey={key}
                data={val as any}
                delay={i * 80}
                prevScore={getPrevScore(key)}
              />
            ))}
          </div>
        </Card>
      )}

      {/* ── MARKET TAB ── */}
      {tab === 'market' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {data.marketAnalysis && (
            <Card>
              <SectionHeader icon={<Icon.Globe />} title="Анализ рынка (TAM/SAM/SOM)" color={T.accentCyan}/>
              <div style={{ padding: '20px', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
                {[
                  { label: 'TAM', desc: 'Total Addressable Market', val: data.marketAnalysis.tam, color: T.accentBlue },
                  { label: 'SAM', desc: 'Serviceable Addressable Market', val: data.marketAnalysis.sam, color: T.accentPurple },
                  { label: 'SOM', desc: 'Serviceable Obtainable Market', val: data.marketAnalysis.som, color: T.accentGreen },
                ].map(m => (
                  <div key={m.label} style={{ padding: '16px', background: m.color + '0a', border: `1px solid ${m.color}20`, borderRadius: 12, textAlign: 'center' }}>
                    <p style={{ fontSize: 22, fontWeight: 800, color: m.color, margin: '0 0 4px', letterSpacing: '-0.5px' }}>{m.label}</p>
                    <p style={{ fontSize: 10, color: T.textTertiary, margin: '0 0 10px', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{m.desc}</p>
                    <p style={{ fontSize: 12, color: T.textSecondary, margin: 0, lineHeight: 1.5 }}>{m.val}</p>
                  </div>
                ))}
              </div>
              <div style={{ padding: '0 20px 20px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <div style={{ padding: '12px', background: 'rgba(255,255,255,0.03)', borderRadius: 10, border: `1px solid ${T.border}` }}>
                  <p style={{ fontSize: 10, color: T.textTertiary, margin: '0 0 4px', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Рост рынка</p>
                  <p style={{ fontSize: 16, fontWeight: 700, color: T.accentGreen, margin: 0 }}>{data.marketAnalysis.growthRate}</p>
                </div>
                <div style={{ padding: '12px', background: 'rgba(255,255,255,0.03)', borderRadius: 10, border: `1px solid ${T.border}` }}>
                  <p style={{ fontSize: 10, color: T.textTertiary, margin: '0 0 6px', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Ключевые тренды</p>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                    {data.marketAnalysis.keyTrends?.map((t, i) => (
                      <p key={i} style={{ fontSize: 11, color: T.textSecondary, margin: 0 }}>↗ {t}</p>
                    ))}
                  </div>
                </div>
              </div>
            </Card>
          )}

          {data.unitEconomics && (
            <Card>
              <SectionHeader icon={<Icon.Dollar />} title="Unit Economics (оценочно)" subtitle="Консервативная оценка для рынка Казахстана" color={T.accentGreen}/>
              <div style={{ padding: '20px', display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 10 }}>
                {[
                  { label: 'CAC (стоимость привлечения)', val: data.unitEconomics.estimatedCAC, info: 'Customer Acquisition Cost' },
                  { label: 'LTV (ценность клиента)', val: data.unitEconomics.estimatedLTV, info: 'Lifetime Value' },
                  { label: 'LTV/CAC соотношение', val: data.unitEconomics.ltvCacRatio, info: 'Норма: >3:1' },
                  { label: 'Срок окупаемости', val: data.unitEconomics.paybackPeriod, info: 'Payback Period' },
                  { label: 'Потенциальная маржа', val: data.unitEconomics.marginPotential, info: 'Gross Margin %', fullWidth: true },
                ].map((item) => (
                  <div key={item.label} style={{ gridColumn: (item as any).fullWidth ? '1 / -1' : 'auto', padding: '14px', background: 'rgba(255,255,255,0.03)', borderRadius: 10, border: `1px solid ${T.border}` }}>
                    <p style={{ fontSize: 10, color: T.textTertiary, margin: '0 0 2px', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{item.label}</p>
                    <p style={{ fontSize: 10, color: T.textTertiary + '80', margin: '0 0 6px' }}>{item.info}</p>
                    <p style={{ fontSize: 15, fontWeight: 600, color: T.textPrimary, margin: 0 }}>{item.val}</p>
                  </div>
                ))}
              </div>
            </Card>
          )}
        </div>
      )}

      {/* ── RISKS TAB ── */}
      {tab === 'risks' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <Card>
            <SectionHeader icon={<Icon.Shield />} title="Матрица рисков" subtitle={`${data.riskMatrix?.length || 0} ключевых рисков`} color={T.accentRed}/>
            <div style={{ padding: '16px 20px', display: 'flex', flexDirection: 'column', gap: 10 }}>
              {data.riskMatrix?.map((risk, i) => {
                const sev = SEVERITY_CONFIG[risk.severity] || SEVERITY_CONFIG.MEDIUM;
                return (
                  <div key={i} style={{ padding: '14px', background: 'rgba(255,255,255,0.02)', borderRadius: 10, border: `1px solid ${T.border}` }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                      <span style={{ fontSize: 11, fontWeight: 600, padding: '2px 8px', borderRadius: 6, background: sev.bg, color: sev.color }}>
                        {sev.label}
                      </span>
                      <span style={{ fontSize: 12, fontWeight: 600, color: T.textPrimary }}>{risk.category}</span>
                    </div>
                    <p style={{ fontSize: 13, color: T.textSecondary, margin: '0 0 8px', lineHeight: 1.5 }}>⚠ {risk.risk}</p>
                    <div style={{ display: 'flex', gap: 6, alignItems: 'flex-start' }}>
                      <span style={{ fontSize: 10, fontWeight: 600, color: T.accentGreen, flexShrink: 0, marginTop: 1 }}>Митигация:</span>
                      <p style={{ fontSize: 12, color: T.textTertiary, margin: 0, lineHeight: 1.5 }}>{risk.mitigation}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>

          {data.competitiveMatrix?.competitiveAdvantages && (
            <Card>
              <SectionHeader icon={<Icon.Target />} title="Конкурентные преимущества" color={T.accentGreen}/>
              <div style={{ padding: '14px 20px', display: 'flex', flexDirection: 'column', gap: 6 }}>
                {data.competitiveMatrix.competitiveAdvantages.map((adv, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 12px', background: T.accentGreen + '08', borderRadius: 8, border: `1px solid ${T.accentGreen}18` }}>
                    <span style={{ color: T.accentGreen, fontSize: 12 }}>✓</span>
                    <span style={{ fontSize: 13, color: T.textSecondary }}>{adv}</span>
                  </div>
                ))}
              </div>
            </Card>
          )}
        </div>
      )}

      {/* ── ROADMAP TAB ── */}
      {tab === 'roadmap' && (
        <Card style={{ padding: '24px' }}>
          <p style={{ fontSize: 10, fontWeight: 600, color: T.textTertiary, letterSpacing: '0.08em', textTransform: 'uppercase', margin: '0 0 24px' }}>
            Дорожная карта · {data.roadmap?.length || 0} фаз
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {data.roadmap?.map((phase: any, i: number) => {
              const phaseColors = [T.accentBlue, T.accentPurple, T.accentGreen];
              const color = phaseColors[i] || T.accentBlue;
              return (
                <div key={i} style={{ display: 'flex', gap: 16 }}>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flexShrink: 0 }}>
                    <div style={{ width: 32, height: 32, borderRadius: '50%', background: color + '20', border: `2px solid ${color}40`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 700, color, flexShrink: 0 }}>
                      {i + 1}
                    </div>
                    {i < (data.roadmap?.length || 0) - 1 && (
                      <div style={{ width: 1, flex: 1, background: `linear-gradient(to bottom, ${color}40, transparent)`, minHeight: 20, marginTop: 4 }}/>
                    )}
                  </div>
                  <div style={{ flex: 1, paddingBottom: 16 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                      <span style={{ fontSize: 14, fontWeight: 700, color: T.textPrimary }}>{phase.phase || `Фаза ${i + 1}`}</span>
                      {phase.duration && (
                        <span style={{ fontSize: 11, color, padding: '2px 8px', borderRadius: 6, background: color + '15', border: `1px solid ${color}25` }}>
                          {phase.duration}
                        </span>
                      )}
                    </div>
                    {phase.goal && <p style={{ fontSize: 13, color: T.textSecondary, margin: '0 0 10px', lineHeight: 1.5 }}>Цель: {phase.goal}</p>}
                    {phase.keyTasks && (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 5, marginBottom: 10 }}>
                        {phase.keyTasks.map((task: string, j: number) => (
                          <div key={j} style={{ display: 'flex', alignItems: 'flex-start', gap: 8, padding: '6px 10px', background: 'rgba(255,255,255,0.02)', borderRadius: 7, border: `1px solid ${T.border}` }}>
                            <span style={{ color, fontSize: 10, marginTop: 2, flexShrink: 0 }}>▸</span>
                            <span style={{ fontSize: 12, color: T.textSecondary, lineHeight: 1.4 }}>{task}</span>
                          </div>
                        ))}
                      </div>
                    )}
                    {phase.successMetric && (
                      <div style={{ padding: '7px 12px', background: color + '0a', borderRadius: 8, border: `1px solid ${color}20`, display: 'flex', gap: 6, alignItems: 'center' }}>
                        <span style={{ fontSize: 10, fontWeight: 600, color, flexShrink: 0 }}>Метрика успеха:</span>
                        <span style={{ fontSize: 11, color: T.textSecondary }}>{phase.successMetric}</span>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
          {data.disclaimer && (
            <p style={{ fontSize: 11, color: T.textTertiary, marginTop: 20, padding: '10px 14px', background: 'rgba(255,255,255,0.03)', borderRadius: 8, lineHeight: 1.5 }}>
              ⓘ {data.disclaimer}
            </p>
          )}
        </Card>
      )}

      {/* ── ADVICE TAB ── */}
      {tab === 'advice' && data.founderAdvice && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <Card>
            <SectionHeader icon={<Icon.Warning />} title="Критические действия" subtitle="Сделать прямо сейчас" color={T.accentRed}/>
            <div style={{ padding: '14px 20px', display: 'flex', flexDirection: 'column', gap: 8 }}>
              {data.founderAdvice.criticalActions?.map((action, i) => (
                <div key={i} style={{ padding: '12px 14px', background: T.accentRed + '08', borderRadius: 10, border: `1px solid ${T.accentRed}20` }}>
                  <p style={{ fontSize: 13, color: T.textSecondary, margin: 0, lineHeight: 1.6 }}>{action}</p>
                </div>
              ))}
            </div>
          </Card>

          <Card>
            <SectionHeader icon={<Icon.Target />} title="Ключевые Milestones" subtitle="30 дней · 90 дней · 6 месяцев" color={T.accentAmber}/>
            <div style={{ padding: '14px 20px', display: 'flex', flexDirection: 'column', gap: 8 }}>
              {data.founderAdvice.shortTermMilestones?.map((m, i) => (
                <div key={i} style={{ display: 'flex', gap: 10, padding: '10px 12px', background: 'rgba(255,255,255,0.03)', borderRadius: 8, border: `1px solid ${T.border}` }}>
                  <span style={{ fontSize: 16, flexShrink: 0 }}>📍</span>
                  <p style={{ fontSize: 13, color: T.textSecondary, margin: 0, lineHeight: 1.5 }}>{m.replace('📍', '').trim()}</p>
                </div>
              ))}
            </div>
          </Card>

          <Card>
            <SectionHeader icon={<Icon.Sparkle />} title="Гипотезы для валидации" subtitle="Проверить в первую очередь" color={T.accentPurple}/>
            <div style={{ padding: '14px 20px', display: 'flex', flexDirection: 'column', gap: 8 }}>
              {data.founderAdvice.keyHypothesesToValidate?.map((h, i) => (
                <div key={i} style={{ display: 'flex', gap: 10, padding: '10px 12px', background: T.accentPurple + '08', borderRadius: 8, border: `1px solid ${T.accentPurple}20` }}>
                  <span style={{ fontSize: 12, fontWeight: 700, color: T.accentPurple, flexShrink: 0 }}>H{i + 1}</span>
                  <p style={{ fontSize: 13, color: T.textSecondary, margin: 0, lineHeight: 1.5 }}>{h}</p>
                </div>
              ))}
            </div>
          </Card>

          {data.founderAdvice.fundraisingReadiness && (
            <Card>
              <SectionHeader icon={<Icon.Dollar />} title="Готовность к инвестициям" color={T.accentGreen}/>
              <div style={{ padding: '16px 20px' }}>
                <p style={{ fontSize: 13, color: T.textSecondary, margin: 0, lineHeight: 1.7 }}>{data.founderAdvice.fundraisingReadiness}</p>
              </div>
            </Card>
          )}
        </div>
      )}

      <style>{`@keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.4; } }`}</style>
    </div>
  );
}

// ─────────────────────────────────────────────
// MAIN PAGE
// ─────────────────────────────────────────────
type AppStep = 'form' | 'questions' | 'analyzing' | 'result';

const DEFAULT_FORM: StartupInput = {
  ideaDescription: '',
  status: 'idea',
  hasTeam: 'no',
  targetAudience: '',
  problemStatement: '',
  monetization: '',
  marketSize: '',
  competitors: '',
  traction: '',
  fundingNeeded: '',
};

export default function Home() {
  const [form, setForm] = useState<StartupInput>(DEFAULT_FORM);
  const [step, setStep] = useState<AppStep>('form');
  const [questions, setQuestions] = useState<ClarifyingQuestion[]>([]);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [result, setResult] = useState<(EvaluationResponse & { devilsAdvocate?: DevilsAdvocate }) | null>(null);
  const [previousResult, setPreviousResult] = useState<EvaluationResponse | null>(null);

  // Load previous result for delta tracking
  useEffect(() => {
    const history = localStorage.getItem('analysisHistory');
    if (history) {
      const parsed = JSON.parse(history);
      if (parsed.length > 0) setPreviousResult(parsed[0]);
    }
  }, []);

  // Step 1: Submit form → get clarifying questions
  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStep('analyzing');
    try {
      const res = await fetch('/api/evaluate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mode: 'questions', input: form }),
      });
      const data = await res.json();
      if (data.questions && data.questions.length > 0) {
        setQuestions(data.questions);
        setStep('questions');
      } else {
        // Skip questions if API returned empty or failed
        await runFullAnalysis({});
      }
    } catch {
      // Fallback: skip questions
      await runFullAnalysis({});
    }
  };

  // Step 2: Submit answers → full analysis
  const runFullAnalysis = async (submittedAnswers: Record<string, string>) => {
    setAnswers(submittedAnswers);
    setStep('analyzing');
    try {
      const answersWithQuestions: Record<string, string> = {};
      Object.entries(submittedAnswers).forEach(([qId, answer]) => {
        const q = questions.find(q => q.id === qId);
        if (q && answer.trim()) {
          answersWithQuestions[q.question] = answer;
        }
      });

      const res = await fetch('/api/evaluate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mode: 'analyze', input: form, answers: answersWithQuestions }),
      });
      const data = await res.json();
      setResult(data);

      const analysisForHistory = {
        id: Date.now(), ...data, input: form,
        timestamp: new Date().toISOString(),
        ideaPreview: form.ideaDescription.slice(0, 50),
      };
      const saved = localStorage.getItem('analysisHistory');
      const history = saved ? JSON.parse(saved) : [];
      // Save previous result for delta tracking
      if (history.length > 0) setPreviousResult(history[0]);
      localStorage.setItem('analysisHistory', JSON.stringify([analysisForHistory, ...history].slice(0, 20)));
      window.dispatchEvent(new Event('analysisSaved'));
      window.dispatchEvent(new Event('switchToAnalyzeTab'));
      setStep('result');
    } catch {
      setStep('form');
    }
  };

  const reset = () => {
    setResult(null);
    setForm(DEFAULT_FORM);
    setQuestions([]);
    setAnswers({});
    setStep('form');
  };

  // Load analysis from history
  useEffect(() => {
    const handleLoad = (e: Event) => {
      const analysis = (e as CustomEvent).detail;
      if (analysis) {
        setResult(analysis as EvaluationResponse);
        if (analysis.input) setForm(analysis.input);
        setStep('result');
      }
    };
    window.addEventListener('loadAnalysis', handleLoad);
    return () => window.removeEventListener('loadAnalysis', handleLoad);
  }, []);

  return (
    <AppLayout>
      <main style={{ padding: '40px 24px 80px', maxWidth: 960, margin: '0 auto' }}>

        {/* LOADING */}
        {step === 'analyzing' && <LoadingScreen hasAnswers={Object.keys(answers).some(k => answers[k]?.trim())} />}

        {/* FORM */}
        {step === 'form' && (
          <div>
            <div style={{ textAlign: 'center', marginBottom: 40 }}>
              <div style={{ display: 'inline-flex', marginBottom: 16 }}>
                <Badge color={T.accentBlue}>
                  <span style={{ width: 5, height: 5, borderRadius: '50%', background: T.accentBlue, display: 'inline-block', animation: 'pulse 2s ease-in-out infinite' }}/>
                  Venture Due Diligence · Казахстан
                </Badge>
              </div>
              <h1 style={{
                fontSize: 'clamp(30px, 5vw, 48px)', fontWeight: 700, margin: '0 0 14px',
                letterSpacing: '-1.5px', lineHeight: 1.1,
                background: 'linear-gradient(135deg, #f5f5f7 0%, rgba(245,245,247,0.5) 100%)',
                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
              }}>
                Профессиональный анализ<br />стартапа за 60 секунд
              </h1>
              <p style={{ fontSize: 15, color: T.textTertiary, maxWidth: 520, margin: '0 auto', lineHeight: 1.65 }}>
                Используем методологию VC-фондов: TAM/SAM/SOM, Unit Economics, Risk Matrix, Founder-Market Fit
              </p>
            </div>

            <form onSubmit={handleFormSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>

              <Card>
                <SectionHeader icon={<Icon.Target />} title="Продукт & Проблема" subtitle="Базовая информация о стартапе"/>
                <div style={{ padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: 18 }}>
                  <div>
                    <label style={labelStyle}>Описание идеи / MVP <span style={{ color: T.accentRed, textTransform: 'none', fontWeight: 400 }}>*</span></label>
                    <textarea rows={4} required style={{ ...inputStyle, resize: 'none' }}
                      placeholder="Детально: что именно строите, как работает, чем отличается. Пример: SaaS-платформа для репетиторов с AI-генерацией тестов и аналитикой успеваемости студентов..."
                      value={form.ideaDescription} onChange={e => setForm({ ...form, ideaDescription: e.target.value })}
                      onFocus={e => { e.target.style.borderColor = T.borderFocus; }} onBlur={e => { e.target.style.borderColor = T.border; }}
                    />
                  </div>
                  <div>
                    <label style={labelStyle}>Какую проблему решаем? <span style={{ color: T.accentRed, textTransform: 'none', fontWeight: 400 }}>*</span></label>
                    <textarea rows={3} required style={{ ...inputStyle, resize: 'none' }}
                      placeholder="Конкретная боль с данными: 'Студенты тратят 3+ часа на поиск репетитора, 70% сессий проходят без структуры...'"
                      value={form.problemStatement} onChange={e => setForm({ ...form, problemStatement: e.target.value })}
                      onFocus={e => { e.target.style.borderColor = T.borderFocus; }} onBlur={e => { e.target.style.borderColor = T.border; }}
                    />
                  </div>
                </div>
              </Card>

              <Card>
                <SectionHeader icon={<Icon.Rocket />} title="Команда & Статус" color={T.accentPurple}/>
                <div style={{ padding: '20px 24px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                  <div>
                    <label style={labelStyle}>Статус проекта</label>
                    <Select value={form.status} onChange={v => setForm({ ...form, status: v as StartupInput['status'] })} options={[
                      { value: 'idea', label: '💡 Только идея' },
                      { value: 'prototype', label: '🎨 Прототип / Figma' },
                      { value: 'mvp', label: '🚀 Готовый MVP' },
                    ]}/>
                  </div>
                  <div>
                    <label style={labelStyle}>Команда</label>
                    <Select value={form.hasTeam} onChange={v => setForm({ ...form, hasTeam: v as StartupInput['hasTeam'] })} options={[
                      { value: 'no', label: '👤 Solo founder' },
                      { value: 'partial', label: '🤝 Частично собрана' },
                      { value: 'yes', label: '👥 Полная команда' },
                    ]}/>
                  </div>
                  <div>
                    <label style={labelStyle}>Целевая аудитория <span style={{ color: T.accentRed, textTransform: 'none', fontWeight: 400 }}>*</span></label>
                    <input type="text" required style={inputStyle}
                      placeholder="Студенты 3-4 курса технических вузов Алматы..."
                      value={form.targetAudience} onChange={e => setForm({ ...form, targetAudience: e.target.value })}
                      onFocus={e => { e.target.style.borderColor = T.borderFocus; }} onBlur={e => { e.target.style.borderColor = T.border; }}
                    />
                  </div>
                  <div>
                    <label style={labelStyle}>Монетизация</label>
                    <input type="text" style={inputStyle}
                      placeholder="Подписка 2000 тг/мес, freemium, B2B..."
                      value={form.monetization} onChange={e => setForm({ ...form, monetization: e.target.value })}
                      onFocus={e => { e.target.style.borderColor = T.borderFocus; }} onBlur={e => { e.target.style.borderColor = T.border; }}
                    />
                  </div>
                </div>
              </Card>

              <Card>
                <SectionHeader icon={<Icon.Globe />} title="Рынок & Трекшн" subtitle="Эти данные резко улучшат качество анализа" color={T.accentGreen}/>
                <div style={{ padding: '20px 24px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                  <div>
                    <label style={labelStyle}>Объём рынка (ваша оценка)</label>
                    <input type="text" style={inputStyle}
                      placeholder="EdTech РК — ~$50M, растёт 20%/год..."
                      value={form.marketSize || ''} onChange={e => setForm({ ...form, marketSize: e.target.value })}
                      onFocus={e => { e.target.style.borderColor = T.borderFocus; }} onBlur={e => { e.target.style.borderColor = T.border; }}
                    />
                  </div>
                  <div>
                    <label style={labelStyle}>Требуемые инвестиции</label>
                    <input type="text" style={inputStyle}
                      placeholder="$50K Pre-Seed на 12 мес runway..."
                      value={form.fundingNeeded || ''} onChange={e => setForm({ ...form, fundingNeeded: e.target.value })}
                      onFocus={e => { e.target.style.borderColor = T.borderFocus; }} onBlur={e => { e.target.style.borderColor = T.border; }}
                    />
                  </div>
                  <div>
                    <label style={labelStyle}>Конкуренты</label>
                    <input type="text" style={inputStyle}
                      placeholder="Учи.ру, Stepik, местные Telegram-курсы..."
                      value={form.competitors || ''} onChange={e => setForm({ ...form, competitors: e.target.value })}
                      onFocus={e => { e.target.style.borderColor = T.borderFocus; }} onBlur={e => { e.target.style.borderColor = T.border; }}
                    />
                  </div>
                  <div>
                    <label style={labelStyle}>Трекшн & Метрики</label>
                    <input type="text" style={inputStyle}
                      placeholder="200 подписчиков, 30 кастдев-интервью, 5 LOI..."
                      value={form.traction || ''} onChange={e => setForm({ ...form, traction: e.target.value })}
                      onFocus={e => { e.target.style.borderColor = T.borderFocus; }} onBlur={e => { e.target.style.borderColor = T.border; }}
                    />
                  </div>
                </div>
              </Card>

              {/* Step indicator */}
              <div style={{
                display: 'flex', alignItems: 'center', gap: 8, padding: '10px 16px',
                background: `${T.accentPurple}08`, borderRadius: 10, border: `1px solid ${T.accentPurple}20`,
              }}>
                <Icon.Question />
                <span style={{ fontSize: 12, color: T.textTertiary }}>
                  После отправки система задаст 3-4 уточняющих вопроса для повышения точности анализа
                </span>
              </div>

              <button type="submit" style={{
                width: '100%', padding: '15px', borderRadius: 14, border: 'none', cursor: 'pointer',
                background: 'linear-gradient(135deg, #0a84ff 0%, #bf5af2 100%)',
                color: 'white', fontSize: 15, fontWeight: 600, letterSpacing: '-0.2px',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
                transition: 'opacity 0.15s, transform 0.1s',
                boxShadow: '0 2px 40px -8px rgba(10,132,255,0.6)',
              }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = 'scale(1.01)'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = 'scale(1)'; }}
              >
                <Icon.Sparkle />
                Начать Due Diligence
                <Icon.Arrow />
              </button>

              <div style={{ display: 'flex', justifyContent: 'center', gap: 8, flexWrap: 'wrap' }}>
                {['TAM/SAM/SOM', 'Unit Economics', 'Risk Matrix', 'Devil\'s Advocate', 'Roadmap', 'Founder Advice'].map(f => (
                  <span key={f} style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 11, color: T.textTertiary, padding: '4px 10px', borderRadius: 20, border: `1px solid ${T.border}` }}>
                    <span style={{ color: T.accentGreen, fontSize: 9 }}>●</span> {f}
                  </span>
                ))}
              </div>
            </form>
          </div>
        )}

        {/* CLARIFYING QUESTIONS */}
        {step === 'questions' && (
          <ClarifyingQuestionsStep
            questions={questions}
            onSubmit={runFullAnalysis}
            onSkip={() => runFullAnalysis({})}
          />
        )}

        {/* RESULT */}
        {step === 'result' && result && (
          <div>
            <div style={{
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              marginBottom: 24, padding: '10px 16px',
              background: T.bgCard, border: `1px solid ${T.border}`, borderRadius: 12,
            }}>
              <button onClick={reset} style={{
                display: 'flex', alignItems: 'center', gap: 8, background: 'none', border: 'none',
                color: T.textTertiary, cursor: 'pointer', fontSize: 13, fontWeight: 500,
                transition: 'color 0.15s', padding: 0,
              }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = T.textPrimary; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = T.textTertiary; }}
              >
                <Icon.Back /> Новый анализ
              </button>
              <Badge color={T.accentGreen}>
                <span style={{ width: 5, height: 5, borderRadius: '50%', background: T.accentGreen, display: 'inline-block' }}/>
                Due Diligence завершён
              </Badge>
            </div>
            <ReportCard data={result} previousData={previousResult || undefined} />
          </div>
        )}
      </main>

      <style>{`
        @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.35; } }
        * { box-sizing: border-box; }
        input::placeholder, textarea::placeholder { color: rgba(245,245,247,0.22); }
        select option { background: #111; color: #f5f5f7; }
        button:disabled { pointer-events: none; }
      `}</style>
    </AppLayout>
  );
}