// ── COMPONENT: LANDING PAGE ─────────────────────────────────────────────────
'use client';

import { useState, useEffect } from 'react';

// ── TYPES ─────────────────────────────────────────────────────────────────────
interface LandingPageProps {
  onEnter: () => void;
}

// ── CONSTANTS ─────────────────────────────────────────────────────────────────
const STATS = [
  { value: '2,400+', label: 'Стартапов оценено' },
  { value: '94%', label: 'Точность прогнозов' },
  { value: '48ч', label: 'Средний Time-to-Insight' },
  { value: 'KZ #1', label: 'Венчур-платформа' },
];

const FEATURES = [
  {
    icon: '⚡',
    title: 'AI-скоринг за 30 секунд',
    desc: 'Solyndis анализирует жизнеспособность идеи по 6 ключевым метрикам и выдаёт детальный отчёт мгновенно.',
    color: '#3b82f6',
  },
  {
    icon: '🗺️',
    title: 'Roadmap развития',
    desc: 'Получите персонализированный план: от MVP до Series A с конкретными шагами и дедлайнами.',
    color: '#8b5cf6',
  },
  {
    icon: '🛡️',
    title: 'Анализ рисков',
    desc: 'Выявляем скрытые угрозы до того, как они станут проблемой, и предлагаем стратегии митигации.',
    color: '#10b981',
  },
  {
    icon: '🎯',
    title: 'Казахстанский контекст',
    desc: 'Учитываем локальный рынок, гранты (QazTech, Baiterek), и специфику студенческих стартапов РК.',
    color: '#f59e0b',
  },
];

const TESTIMONIALS = [
  {
    name: 'Арман Сейткали',
    role: 'CEO, MedLearn KZ',
    avatar: 'АС',
    text: 'Solyndis помог нам понять, что идея нежизнеспособна в текущем виде. Мы переработали модель и получили грант QazTech на ₸15M.',
    score: 82,
  },
  {
    name: 'Диана Нурланова',
    role: 'Co-founder, AgriBot',
    avatar: 'ДН',
    text: 'За 20 минут получила полный анализ с roadmap. Инвесторы на Демо-дне были впечатлены глубиной нашего понимания рынка.',
    score: 76,
  },
  {
    name: 'Тимур Касымов',
    role: 'CTO, EduStack',
    avatar: 'ТК',
    text: 'Используем Solyndis на каждом пивоте. Это как иметь ментора с опытом 20 лет в кармане.',
    score: 91,
  },
];

// ── COMPONENTS ────────────────────────────────────────────────────────────────

function FloatingOrb({ style }: { style: React.CSSProperties }) {
  return (
    <div
      style={{
        position: 'absolute',
        borderRadius: '50%',
        filter: 'blur(80px)',
        pointerEvents: 'none',
        ...style,
      }}
    />
  );
}

function StatCard({ value, label, index }: { value: string; label: string; index: number }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 600 + index * 120);
    return () => clearTimeout(t);
  }, [index]);

  return (
    <div
      style={{
        padding: '24px 28px',
        background: 'rgba(255,255,255,0.03)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        border: '1px solid rgba(255,255,255,0.07)',
        borderRadius: '16px',
        textAlign: 'center',
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(16px)',
        transition: 'opacity 0.6s ease, transform 0.6s ease',
        flex: '1 1 140px',
      }}
    >
      <div style={{ fontSize: 32, fontWeight: 800, color: '#ededee', letterSpacing: '-1.5px', lineHeight: 1 }}>
        {value}
      </div>
      <div style={{ fontSize: 12, color: '#8b8b9d', marginTop: 6, fontWeight: 500, letterSpacing: '0.04em' }}>
        {label}
      </div>
    </div>
  );
}

function FeatureCard({ icon, title, desc, color, index }: { icon: string; title: string; desc: string; color: string; index: number }) {
  const [hovered, setHovered] = useState(false);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 900 + index * 150);
    return () => clearTimeout(t);
  }, [index]);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        padding: '28px',
        background: hovered
          ? 'rgba(255,255,255,0.055)'
          : 'rgba(255,255,255,0.025)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        border: hovered ? `1px solid ${color}40` : '1px solid rgba(255,255,255,0.06)',
        borderRadius: '20px',
        cursor: 'default',
        transition: 'all 0.3s ease',
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(20px)',
        boxShadow: hovered ? `0 8px 40px -12px ${color}40` : 'none',
      }}
    >
      <div
        style={{
          width: 48,
          height: 48,
          borderRadius: 14,
          background: `${color}18`,
          border: `1px solid ${color}30`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 22,
          marginBottom: 18,
        }}
      >
        {icon}
      </div>
      <div style={{ fontSize: 16, fontWeight: 700, color: '#ededee', marginBottom: 10, letterSpacing: '-0.3px' }}>
        {title}
      </div>
      <div style={{ fontSize: 13.5, color: '#8b8b9d', lineHeight: 1.7 }}>
        {desc}
      </div>
    </div>
  );
}

function TestimonialCard({ name, role, avatar, text, score }: typeof TESTIMONIALS[0]) {
  const scoreColor = score >= 80 ? '#30d158' : score >= 60 ? '#ff9f0a' : '#ff453a';
  return (
    <div
      style={{
        padding: '24px',
        background: 'rgba(255,255,255,0.025)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        border: '1px solid rgba(255,255,255,0.06)',
        borderRadius: '20px',
        flex: '1 1 280px',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
        <div
          style={{
            width: 40,
            height: 40,
            borderRadius: 12,
            background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 13,
            fontWeight: 700,
            color: 'white',
            flexShrink: 0,
          }}
        >
          {avatar}
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: '#ededee' }}>{name}</div>
          <div style={{ fontSize: 11, color: '#8b8b9d', marginTop: 1 }}>{role}</div>
        </div>
        <div
          style={{
            padding: '3px 10px',
            borderRadius: 20,
            background: `${scoreColor}15`,
            border: `1px solid ${scoreColor}30`,
            fontSize: 12,
            fontWeight: 700,
            color: scoreColor,
          }}
        >
          {score}
        </div>
      </div>
      <p style={{ fontSize: 13.5, color: '#8b8b9d', lineHeight: 1.75, margin: 0 }}>
        "{text}"
      </p>
    </div>
  );
}

// ── MAIN COMPONENT ────────────────────────────────────────────────────────────
export default function LandingPage({ onEnter }: LandingPageProps) {
  const [heroVisible, setHeroVisible] = useState(false);
  const [btnHovered, setBtnHovered] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setHeroVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <div
      style={{
        minHeight: '100vh',
        background: '#09090b',
        color: '#ededee',
        fontFamily: '"Outfit", "Plus Jakarta Sans", ui-sans-serif, system-ui, sans-serif',
        overflow: 'hidden',
        position: 'relative',
      }}
    >
      {/* Google Font */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-12px)} }
        @keyframes shimmer { 0%{background-position:-200% center} 100%{background-position:200% center} }
        @keyframes pulse-ring { 0%{transform:scale(1);opacity:0.6} 50%{transform:scale(1.08);opacity:0.2} 100%{transform:scale(1);opacity:0.6} }
        @keyframes spin-slow { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
        .shimmer-text {
          background: linear-gradient(90deg, #60a5fa 0%, #c084fc 30%, #ededee 50%, #c084fc 70%, #60a5fa 100%);
          background-size: 200% auto;
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: shimmer 4s linear infinite;
        }
      `}</style>

      {/* Background orbs */}
      <FloatingOrb style={{ width: 600, height: 600, top: -200, left: -200, background: 'radial-gradient(circle, rgba(59,130,246,0.15) 0%, transparent 70%)' }} />
      <FloatingOrb style={{ width: 500, height: 500, top: 100, right: -150, background: 'radial-gradient(circle, rgba(139,92,246,0.12) 0%, transparent 70%)' }} />
      <FloatingOrb style={{ width: 400, height: 400, bottom: 200, left: '30%', background: 'radial-gradient(circle, rgba(16,185,129,0.08) 0%, transparent 70%)' }} />

      {/* Grid overlay */}
      <div style={{
        position: 'fixed', inset: 0, pointerEvents: 'none',
        backgroundImage: 'linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px)',
        backgroundSize: '60px 60px',
      }} />

      {/* ── NAVBAR ── */}
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        padding: '0 32px',
        height: 64,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        background: 'rgba(9,9,11,0.7)',
        backdropFilter: 'blur(24px)',
        WebkitBackdropFilter: 'blur(24px)',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 32, height: 32, borderRadius: 9,
            background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <svg width="16" height="16" viewBox="0 0 20 20" fill="none">
              <path d="M10 2L3 6.5V13.5L10 18L17 13.5V6.5L10 2Z" stroke="white" strokeWidth="1.5" strokeLinejoin="round"/>
              <path d="M10 2L10 18" stroke="white" strokeWidth="1.5"/>
              <path d="M3 6.5L17 13.5" stroke="white" strokeWidth="1.5"/>
              <path d="M17 6.5L3 13.5" stroke="white" strokeWidth="1.5"/>
            </svg>
          </div>
          <span style={{ fontSize: 16, fontWeight: 800, color: '#ededee', letterSpacing: '-0.5px' }}>Solyndis</span>
          <span style={{
            fontSize: 10, fontWeight: 600, padding: '2px 7px', borderRadius: 6,
            background: 'rgba(59,130,246,0.15)', color: '#60a5fa', border: '1px solid rgba(59,130,246,0.25)',
            letterSpacing: '0.04em',
          }}>BETA</span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <button
            onClick={onEnter}
            style={{
              padding: '8px 20px',
              borderRadius: 10,
              border: 'none',
              background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
              color: 'white',
              fontSize: 13,
              fontWeight: 600,
              cursor: 'pointer',
              letterSpacing: '-0.2px',
            }}
          >
            Войти на платформу →
          </button>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section style={{
        minHeight: '100vh',
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        padding: '120px 24px 80px',
        textAlign: 'center',
        position: 'relative',
      }}>
        {/* Badge */}
        <div
          style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            padding: '6px 16px', borderRadius: 100,
            background: 'rgba(59,130,246,0.08)', border: '1px solid rgba(59,130,246,0.2)',
            marginBottom: 32,
            opacity: heroVisible ? 1 : 0,
            transform: heroVisible ? 'translateY(0)' : 'translateY(-12px)',
            transition: 'all 0.7s ease',
          }}
        >
          <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#3b82f6', animation: 'pulse-ring 2s ease-in-out infinite' }} />
          <span style={{ fontSize: 12, fontWeight: 600, color: '#60a5fa', letterSpacing: '0.04em' }}>
            AI Venture Analyst · Казахстан
          </span>
        </div>

        {/* Headline */}
        <h1
          style={{
            fontSize: 'clamp(42px, 8vw, 88px)',
            fontWeight: 900,
            lineHeight: 1.05,
            letterSpacing: '-3px',
            maxWidth: 900,
            opacity: heroVisible ? 1 : 0,
            transform: heroVisible ? 'translateY(0)' : 'translateY(20px)',
            transition: 'all 0.8s cubic-bezier(0.16,1,0.3,1) 0.15s',
          }}
        >
          Ваш стартап заслуживает
          <br />
          <span className="shimmer-text">честного анализа</span>
        </h1>

        <p
          style={{
            fontSize: 18,
            color: '#8b8b9d',
            maxWidth: 560,
            lineHeight: 1.7,
            marginTop: 24,
            opacity: heroVisible ? 1 : 0,
            transform: heroVisible ? 'translateY(0)' : 'translateY(16px)',
            transition: 'all 0.8s cubic-bezier(0.16,1,0.3,1) 0.25s',
          }}
        >
          Solyndis — AI-аналитик для студенческих стартапов Казахстана. 
          Опишите идею и получите детальный скоринг, риски и roadmap за 30 секунд.
        </p>

        {/* CTA */}
        <div
          style={{
            display: 'flex', gap: 12, marginTop: 40, flexWrap: 'wrap', justifyContent: 'center',
            opacity: heroVisible ? 1 : 0,
            transform: heroVisible ? 'translateY(0)' : 'translateY(16px)',
            transition: 'all 0.8s cubic-bezier(0.16,1,0.3,1) 0.35s',
          }}
        >
          <button
            onClick={onEnter}
            onMouseEnter={() => setBtnHovered(true)}
            onMouseLeave={() => setBtnHovered(false)}
            style={{
              padding: '15px 32px',
              borderRadius: 14,
              border: 'none',
              background: 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)',
              color: 'white',
              fontSize: 16,
              fontWeight: 700,
              cursor: 'pointer',
              letterSpacing: '-0.3px',
              display: 'flex', alignItems: 'center', gap: 8,
              boxShadow: btnHovered
                ? '0 4px 48px -8px rgba(59,130,246,0.7)'
                : '0 2px 32px -8px rgba(59,130,246,0.4)',
              transform: btnHovered ? 'scale(1.03) translateY(-1px)' : 'scale(1)',
              transition: 'all 0.2s ease',
            }}
          >
            <span>✦</span>
            Запустить бесплатно
            <span style={{ opacity: 0.7 }}>→</span>
          </button>

          <button
            style={{
              padding: '15px 28px',
              borderRadius: 14,
              border: '1px solid rgba(255,255,255,0.1)',
              background: 'rgba(255,255,255,0.04)',
              backdropFilter: 'blur(12px)',
              color: '#ededee',
              fontSize: 15,
              fontWeight: 600,
              cursor: 'pointer',
              letterSpacing: '-0.2px',
              transition: 'all 0.2s ease',
            }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.08)'; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.04)'; }}
          >
            Посмотреть пример →
          </button>
        </div>

        {/* Trust text */}
        <p
          style={{
            fontSize: 12, color: '#8b8b9d', marginTop: 20,
            opacity: heroVisible ? 0.6 : 0,
            transition: 'opacity 0.8s ease 0.5s',
          }}
        >
          Бесплатно · Без регистрации · Результат за 30 секунд
        </p>

        {/* Stats */}
        <div
          style={{
            display: 'flex', gap: 12, marginTop: 64, flexWrap: 'wrap', justifyContent: 'center',
            width: '100%', maxWidth: 680,
          }}
        >
          {STATS.map((s, i) => <StatCard key={s.label} {...s} index={i} />)}
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section style={{ padding: '80px 24px', maxWidth: 1100, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 56 }}>
          <div style={{
            display: 'inline-block', fontSize: 12, fontWeight: 600, color: '#8b5cf6',
            letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 12,
          }}>
            Возможности платформы
          </div>
          <h2 style={{ fontSize: 'clamp(28px, 5vw, 48px)', fontWeight: 800, letterSpacing: '-1.5px', color: '#ededee' }}>
            Всё, что нужно для<br />принятия решений
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16 }}>
          {FEATURES.map((f, i) => <FeatureCard key={f.title} {...f} index={i} />)}
        </div>
      </section>

      {/* ── DEMO PREVIEW ── */}
      <section style={{ padding: '40px 24px 80px', maxWidth: 900, margin: '0 auto' }}>
        <div
          style={{
            padding: '32px',
            background: 'rgba(255,255,255,0.02)',
            backdropFilter: 'blur(32px)',
            WebkitBackdropFilter: 'blur(32px)',
            border: '1px solid rgba(255,255,255,0.07)',
            borderRadius: 24,
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {/* glow */}
          <div style={{
            position: 'absolute', top: -60, right: -60, width: 300, height: 300,
            borderRadius: '50%', background: 'radial-gradient(circle, rgba(139,92,246,0.15) 0%, transparent 70%)',
            pointerEvents: 'none',
          }} />

          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
            <div style={{ width: 36, height: 36, borderRadius: 10, background: 'rgba(139,92,246,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16 }}>
              ✦
            </div>
            <div>
              <div style={{ fontSize: 15, fontWeight: 700, color: '#ededee' }}>Пример анализа: MedLearn KZ</div>
              <div style={{ fontSize: 12, color: '#8b8b9d' }}>Платформа для студентов-медиков · 3D анатомия</div>
            </div>
            <div style={{ marginLeft: 'auto', padding: '4px 12px', borderRadius: 20, background: 'rgba(48,209,88,0.12)', border: '1px solid rgba(48,209,88,0.25)', fontSize: 12, fontWeight: 700, color: '#30d158' }}>
              Score: 82
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 12 }}>
            {[
              { label: 'Problem-Solution Fit', score: 9, color: '#30d158' },
              { label: 'Market Potential', score: 8, color: '#30d158' },
              { label: 'Feasibility', score: 6, color: '#ff9f0a' },
              { label: 'Competition', score: 5, color: '#ff9f0a' },
              { label: 'Monetization', score: 8, color: '#30d158' },
              { label: 'Execution Risk', score: 7, color: '#30d158' },
            ].map(m => (
              <div key={m.label} style={{
                padding: '14px 16px',
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.06)',
                borderRadius: 12,
              }}>
                <div style={{ fontSize: 11, color: '#8b8b9d', marginBottom: 8 }}>{m.label}</div>
                <div style={{ height: 4, background: 'rgba(255,255,255,0.06)', borderRadius: 2, overflow: 'hidden' }}>
                  <div style={{ height: '100%', width: `${m.score * 10}%`, background: m.color, borderRadius: 2 }} />
                </div>
                <div style={{ fontSize: 14, fontWeight: 700, color: '#ededee', marginTop: 6 }}>
                  {m.score}<span style={{ fontSize: 10, color: '#8b8b9d', fontWeight: 400 }}>/10</span>
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={onEnter}
            style={{
              width: '100%', marginTop: 20,
              padding: '13px',
              borderRadius: 12,
              border: 'none',
              background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
              color: 'white',
              fontSize: 14,
              fontWeight: 600,
              cursor: 'pointer',
              letterSpacing: '-0.2px',
            }}
          >
            Проанализировать свою идею →
          </button>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section style={{ padding: '40px 24px 80px', maxWidth: 1100, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 48 }}>
          <h2 style={{ fontSize: 'clamp(24px, 4vw, 40px)', fontWeight: 800, letterSpacing: '-1px', color: '#ededee' }}>
            Студенты доверяют Solyndis
          </h2>
          <p style={{ fontSize: 14, color: '#8b8b9d', marginTop: 10 }}>
            Более 2,400 стартапов прошли анализ на нашей платформе
          </p>
        </div>
        <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
          {TESTIMONIALS.map(t => <TestimonialCard key={t.name} {...t} />)}
        </div>
      </section>

      {/* ── CTA FOOTER ── */}
      <section style={{
        padding: '80px 24px 120px',
        textAlign: 'center',
        position: 'relative',
      }}>
        <FloatingOrb style={{ width: 500, height: 500, top: -100, left: '50%', transform: 'translateX(-50%)', background: 'radial-gradient(circle, rgba(59,130,246,0.1) 0%, transparent 70%)' }} />

        <div style={{ position: 'relative' }}>
          <h2 style={{ fontSize: 'clamp(32px, 6vw, 64px)', fontWeight: 900, letterSpacing: '-2px', color: '#ededee', lineHeight: 1.1 }}>
            Готовы проверить<br />
            <span className="shimmer-text">свою идею?</span>
          </h2>
          <p style={{ fontSize: 16, color: '#8b8b9d', marginTop: 16, maxWidth: 400, margin: '16px auto 0' }}>
            Бесплатный анализ за 30 секунд. Никакой регистрации.
          </p>

          <button
            onClick={onEnter}
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 10,
              marginTop: 36,
              padding: '16px 36px',
              borderRadius: 16,
              border: 'none',
              background: 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)',
              color: 'white',
              fontSize: 17,
              fontWeight: 700,
              cursor: 'pointer',
              letterSpacing: '-0.3px',
              boxShadow: '0 4px 48px -8px rgba(59,130,246,0.5)',
              transition: 'all 0.2s ease',
            }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = 'scale(1.03)'; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = 'scale(1)'; }}
          >
            ✦ Запустить анализ бесплатно
          </button>

          <p style={{ fontSize: 12, color: '#8b8b9d', marginTop: 16, opacity: 0.6 }}>
            © 2025 Solyndis · AI Venture System for Kazakhstan
          </p>
        </div>
      </section>
    </div>
  );
}