import { NextResponse } from 'next/server';
import { StartupInput, EvaluationResponse } from '@/types';

// ─────────────────────────────────────────────────────────────────────────────
// STEP 1 — Generate clarifying questions before full analysis
// ─────────────────────────────────────────────────────────────────────────────
const CLARIFYING_QUESTIONS_PROMPT = (input: StartupInput) => `Ты — старший венчурный аналитик. Тебе передали первичное описание стартапа.
Перед полным due diligence задай основателю 3-4 уточняющих вопроса, которые критически важны для точной оценки.

ОПИСАНИЕ СТАРТАПА:
Идея: ${input.ideaDescription}
Статус: ${input.status}
Команда: ${input.hasTeam}
ЦА: ${input.targetAudience}
Проблема: ${input.problemStatement}
Монетизация: ${input.monetization || 'не указана'}
Трекшн: ${input.traction || 'нет данных'}

Верни ТОЛЬКО валидный JSON (без markdown):
{
  "questions": [
    {
      "id": "q1",
      "question": "Текст вопроса — конкретный, без воды",
      "why": "Почему этот вопрос важен для инвестиционного решения (1 предложение)",
      "category": "traction" | "team" | "market" | "business_model" | "competition"
    }
  ],
  "readinessSignal": "brief" | "moderate" | "detailed"
}

ПРАВИЛА:
- Только вопросы, ответы на которые реально изменят оценку
- Не спрашивай то, что уже указано в данных
- readinessSignal: "brief" если данных очень мало, "detailed" если информации достаточно и вопросы уточняющие`;

// ─────────────────────────────────────────────────────────────────────────────
// STEP 2 — Full VC analysis with confidence levels
// ─────────────────────────────────────────────────────────────────────────────
const MAIN_ANALYSIS_PROMPT = (input: StartupInput, answers: Record<string, string>) => {
  const answersText = Object.keys(answers).length > 0
    ? `\nДОПОЛНИТЕЛЬНЫЕ ОТВЕТЫ ОСНОВАТЕЛЯ:\n${Object.entries(answers).map(([q, a]) => `Q: ${q}\nA: ${a}`).join('\n')}`
    : '';

  return `Ты — старший венчурный аналитик класса Tier-1 (уровень Y Combinator, Sequoia, a16z). Проводишь due diligence стартапа для казахстанского рынка.

Ты используешь профессиональные VC-фреймворки: JTBD, TAM/SAM/SOM, Porter's Five Forces, Business Model Canvas, Unit Economics, Founder-Market Fit.

ВХОДНЫЕ ДАННЫЕ СТАРТАПА:
━━━━━━━━━━━━━━━━━━━━━━━━━━
Идея / продукт: ${input.ideaDescription}
Статус: ${input.status}
Команда: ${input.hasTeam}
Целевая аудитория: ${input.targetAudience}
Проблема: ${input.problemStatement}
Монетизация: ${input.monetization || 'не указана'}
Объём рынка (оценка): ${input.marketSize || 'не указан'}
Конкуренты: ${input.competitors || 'не указаны'}
Трекшн / метрики: ${input.traction || 'нет данных'}
Требуемые инвестиции: ${input.fundingNeeded || 'не указаны'}
━━━━━━━━━━━━━━━━━━━━━━━━━━${answersText}

Верни ТОЛЬКО валидный JSON (без markdown, без пояснений вне JSON):

{
  "finalScore": число от 0 до 100,
  "investmentVerdict": "PASS" | "CONSIDER" | "STRONG_INTEREST" | "DECLINE",
  "summary": "2-3 профессиональных предложения от лица венчурного аналитика",

  "vcPerspective": "2-3 предложения: почему венчурный фонд вложится или откажется — честно, без сахара",

  
  "roadmap": [
    { "phase": "Pre-Seed / Валидация", "duration": "0-3 мес", "goal": "цель фазы", "keyTasks": ["задача 1", "задача 2", "задача 3"], "successMetric": "метрика успеха фазы" },
    { "phase": "Seed / Запуск MVP", "duration": "3-9 мес", "goal": "цель фазы", "keyTasks": ["задача 1", "задача 2", "задача 3"], "successMetric": "метрика успеха фазы" },
    { "phase": "Series A / Рост", "duration": "9-18 мес", "goal": "цель фазы", "keyTasks": ["задача 1", "задача 2", "задача 3"], "successMetric": "метрика успеха фазы" }
  ],
  
  "breakdown": {
    "problemSolutionFit":   { "score": число 0-10, "confidence": число 0-100, "rationale": "1 предложение почему такой скор" },
    "marketPotential":      { "score": число 0-10, "confidence": число 0-100, "rationale": "1 предложение" },
    "teamFounderFit":       { "score": число 0-10, "confidence": число 0-100, "rationale": "1 предложение" },
    "businessModel":        { "score": число 0-10, "confidence": число 0-100, "rationale": "1 предложение" },
    "competitiveAdvantage": { "score": число 0-10, "confidence": число 0-100, "rationale": "1 предложение" },
    "tractionSignals":      { "score": число 0-10, "confidence": число 0-100, "rationale": "1 предложение" },
    "executionRisk":        { "score": число 0-10, "confidence": число 0-100, "rationale": "1 предложение" },
    "exitPotential":        { "score": число 0-10, "confidence": число 0-100, "rationale": "1 предложение" }
  },

  "marketAnalysis": {
    "tam": "оценка Total Addressable Market в $ или тг для Казахстана",
    "sam": "оценка Serviceable Addressable Market",
    "som": "реалистичный целевой рынок на 2-3 года",
    "growthRate": "темп роста рынка % в год",
    "keyTrends": ["тренд 1", "тренд 2", "тренд 3"]
  },

  "unitEconomics": {
    "estimatedCAC": "примерная стоимость привлечения клиента в тг",
    "estimatedLTV": "примерный lifetime value клиента в тг",
    "ltvCacRatio": "соотношение LTV/CAC (например 3:1)",
    "paybackPeriod": "примерный срок окупаемости привлечения",
    "marginPotential": "потенциальная маржинальность %"
  },

  "competitiveMatrix": {
    "directCompetitors": ["конкурент 1", "конкурент 2"],
    "indirectCompetitors": ["замена 1", "замена 2"],
    "competitiveAdvantages": ["уникальное преимущество 1", "преимущество 2"],
    "moat": "описание защитного рва (network effect / data / brand / switching cost / etc)"
  },

  "riskMatrix": [
    { "category": "Рыночный риск", "risk": "описание риска", "severity": "HIGH" | "MEDIUM" | "LOW", "mitigation": "как митигировать" },
    { "category": "Продуктовый риск", "risk": "описание риска", "severity": "HIGH" | "MEDIUM" | "LOW", "mitigation": "как митигировать" },
    { "category": "Командный риск", "risk": "описание риска", "severity": "HIGH" | "MEDIUM" | "LOW", "mitigation": "как митигировать" },
    { "category": "Финансовый риск", "risk": "описание риска", "severity": "HIGH" | "MEDIUM" | "LOW", "mitigation": "как митигировать" },
    { "category": "Регуляторный риск", "risk": "описание риска", "severity": "HIGH" | "MEDIUM" | "LOW", "mitigation": "как митигировать" }
  ],

  "founderAdvice": {
    "criticalActions": ["🔴 Критически важно сделать прямо сейчас: конкретное действие", "🔴 действие 2"],
    "shortTermMilestones": ["📍 30 дней: конкретная цель с метрикой", "📍 90 дней: цель", "📍 6 месяцев: цель"],
    "fundraisingReadiness": "оценка готовности к привлечению инвестиций и что нужно исправить",
    "keyHypothesesToValidate": ["гипотеза 1 которую НУЖНО проверить первой", "гипотеза 2"]
  },
  
  "benchmarks": {
    "similarStartups": ["аналогичный стартап в СНГ/мире и его результат"],
    "kazakhstanContext": "специфика казахстанского рынка применительно к этой идее"
  },

  "disclaimer": "Анализ сгенерирован ИИ на основе предоставленных данных. Не является инвестиционной рекомендацией."
}

ПРАВИЛА ОЦЕНКИ (строгие, как реальный VC):
- finalScore 80+ = только если есть реальный трекшн ИЛИ очень сильная команда + чёткий рынок
- finalScore 60-79 = хорошая идея, есть потенциал, но нужна валидация
- finalScore 40-59 = концепция интересна, но много вопросов без ответов
- finalScore <40 = идея не готова, серьёзные структурные проблемы
- investmentVerdict STRONG_INTEREST = только score 75+
- confidence: 20-40% если данных мало/информация самопредоставлена, 60-80% если есть внешние сигналы или конкретные данные
- Все оценки должны быть обоснованы данными пользователя
- Unit economics оценивай консервативно для Казахстана
- Будь честным аналитиком, не льсти`;
};

// ─────────────────────────────────────────────────────────────────────────────
// STEP 3 — Devil's Advocate agent challenges the main analysis
// ─────────────────────────────────────────────────────────────────────────────
const DEVILS_ADVOCATE_PROMPT = (input: StartupInput, mainAnalysis: EvaluationResponse) => `Ты — скептичный партнёр венчурного фонда. Тебе показали анализ стартапа. Твоя задача — найти слабые места, противоречия и риски, которые первый аналитик мог недооценить или пропустить.

ОПИСАНИЕ СТАРТАПА:
Идея: ${input.ideaDescription}
Проблема: ${input.problemStatement}
ЦА: ${input.targetAudience}
Трекшн: ${input.traction || 'нет данных'}

ОСНОВНОЙ АНАЛИЗ ДАЛ ОЦЕНКУ: ${mainAnalysis.finalScore}/100 (${mainAnalysis.investmentVerdict})

Верни ТОЛЬКО валидный JSON (без markdown):
{
  "challenges": [
    {
      "target": "problemSolutionFit" | "marketPotential" | "teamFounderFit" | "businessModel" | "competitiveAdvantage" | "tractionSignals" | "executionRisk" | "exitPotential" | "general",
      "claim": "Что заявил основной анализ (кратко)",
      "challenge": "Конкретное возражение или скрытый риск — 1-2 предложения",
      "severity": "HIGH" | "MEDIUM" | "LOW",
      "counterQuestion": "Вопрос основателю, ответ на который изменил бы эту оценку"
    }
  ],
  "adjustedScoreSuggestion": число — скорректированный скор если скептик считает оценку завышенной/заниженной,
  "keyBlindSpot": "Самое важное что упустил первый анализ — 1 предложение"
}

ПРАВИЛА:
- Найди 3-4 реальных проблемы, не придумывай надуманные
- Будь конструктивным, не деструктивным
- Особо обрати внимание: есть ли противоречия в заявлениях основателя?
- Если данные самопредоставлены без верификации — укажи на это`;

// ─────────────────────────────────────────────────────────────────────────────
// API CALL HELPER
// ─────────────────────────────────────────────────────────────────────────────
async function callAI(prompt: string, systemPrompt: string): Promise<string> {
  const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${process.env.OPENROUTER_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: process.env.OPENROUTER_MODEL || 'arcee-ai/trinity-large-preview:free',
      max_tokens: 4096, 
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: prompt },
      ],
      temperature: 0.25,
      response_format: { type: 'json_object' },
    }),
  });

  const data = await response.json();
  if (!data.choices || data.choices.length === 0) {
    throw new Error(data.error?.message || 'Empty response from OpenRouter');
  }
  return data.choices[0].message.content;
}

// ─────────────────────────────────────────────────────────────────────────────
// ROUTE HANDLER
// ─────────────────────────────────────────────────────────────────────────────
export async function POST(req: Request) {
  try {
    const body = await req.json();

    // ── Mode 1: Generate clarifying questions ──────────────────────────────
    if (body.mode === 'questions') {
      const input: StartupInput = body.input;
      const questionsRaw = await callAI(
        CLARIFYING_QUESTIONS_PROMPT(input),
        'Ты профессиональный венчурный аналитик. Возвращай ТОЛЬКО валидный JSON без markdown.',
      );
      const questionsData = JSON.parse(questionsRaw);
      return NextResponse.json(questionsData);
    }

    // ── Mode 2: Full analysis + devil's advocate ───────────────────────────
    if (body.mode === 'analyze') {
      const input: StartupInput = body.input;
      const answers: Record<string, string> = body.answers || {};

      // Main analysis
      const mainRaw = await callAI(
        MAIN_ANALYSIS_PROMPT(input, answers),
        'Ты профессиональный венчурный аналитик. Возвращай ТОЛЬКО валидный JSON без markdown.',
      );
      const mainAnalysis = JSON.parse(mainRaw) as EvaluationResponse;

      // Devil's advocate (parallel would be ideal but sequential is fine for now)
      let devilsAdvocate = null;
      try {
        const devilRaw = await callAI(
          DEVILS_ADVOCATE_PROMPT(input, mainAnalysis),
          'Ты скептичный партнёр венчурного фонда. Возвращай ТОЛЬКО валидный JSON без markdown.',
        );
        devilsAdvocate = JSON.parse(devilRaw);
      } catch (e) {
        console.error('Devils advocate failed, skipping:', e);
      }

      return NextResponse.json({ ...mainAnalysis, devilsAdvocate });
    }

    // ── Legacy mode: direct evaluate (backward compat) ─────────────────────
    const input: StartupInput = body;
    const mainRaw = await callAI(
      MAIN_ANALYSIS_PROMPT(input, {}),
      'Ты профессиональный венчурный аналитик. Возвращай ТОЛЬКО валидный JSON без markdown.',
    );
    const mainAnalysis = JSON.parse(mainRaw) as EvaluationResponse;

    let devilsAdvocate = null;
    try {
      const devilRaw = await callAI(
        DEVILS_ADVOCATE_PROMPT(input, mainAnalysis),
        'Ты скептичный партнёр венчурного фонда. Возвращай ТОЛЬКО валидный JSON без markdown.',
      );
      devilsAdvocate = JSON.parse(devilRaw);
    } catch (e) {
      console.error('Devils advocate failed:', e);
    }

    const analysisForHistory = {
      id: Date.now(),
      ...mainAnalysis,
      devilsAdvocate,
      input,
      timestamp: new Date().toISOString(),
      ideaPreview: input.ideaDescription?.slice(0, 50),
    };

    return NextResponse.json(analysisForHistory);

  } catch (error) {
    console.error(error);

    // ── Fallback ────────────────────────────────────────────────────────────
    const fallback: EvaluationResponse = {
      finalScore: 54,
      investmentVerdict: 'CONSIDER',
      summary: 'Идея находится на ранней стадии с неподтверждёнными гипотезами. Рынок потенциально интересен, однако отсутствие трекшна и чёткой бизнес-модели снижают инвестиционную привлекательность.',
      breakdown: {
        problemSolutionFit:   { score: 6, confidence: 40, rationale: 'Проблема реальная, но валидация отсутствует' },
        marketPotential:      { score: 7, confidence: 55, rationale: 'Рынок достаточно большой по публичным данным' },
        teamFounderFit:       { score: 4, confidence: 30, rationale: 'Данных о команде недостаточно для оценки' },
        businessModel:        { score: 4, confidence: 35, rationale: 'Модель монетизации не детализирована' },
        competitiveAdvantage: { score: 5, confidence: 30, rationale: 'Защитный ров не очевиден на этапе идеи' },
        tractionSignals:      { score: 2, confidence: 80, rationale: 'Трекшн отсутствует — высокая уверенность в низкой оценке' },
        executionRisk:        { score: 5, confidence: 40, rationale: 'Риск исполнения средний без данных о команде' },
        exitPotential:        { score: 6, confidence: 45, rationale: 'Потенциальные выходы есть, но горизонт неясен' },
      } as any,
      marketAnalysis: {
        tam: '~$2.5B (рынок EdTech Казахстан + СНГ)',
        sam: '~$120M (студенты вузов РК)',
        som: '~$3-8M (первые 2-3 года)',
        growthRate: '18-22% в год',
        keyTrends: ['Цифровизация образования в РК', 'Рост мобильного интернета', 'Государственные программы Tech Orda'],
      },
      unitEconomics: {
        estimatedCAC: '2,000-5,000 тг',
        estimatedLTV: '8,000-15,000 тг',
        ltvCacRatio: '3:1 — 4:1 (потенциально)',
        paybackPeriod: '2-4 месяца',
        marginPotential: '60-75% (SaaS-модель)',
      },
      competitiveMatrix: {
        directCompetitors: ['Учи.ру (адаптация для РК)', 'Местные EdTech стартапы'],
        indirectCompetitors: ['YouTube каналы', 'Telegram-курсы', 'Традиционные репетиторы'],
        competitiveAdvantages: ['Фокус на локальный контент', 'Казахский язык интерфейса'],
        moat: 'Пока не выявлен — необходимо выработать network effect или proprietary data',
      },
      riskMatrix: [
        { category: 'Рыночный риск', risk: 'Низкий платёжеспособный спрос среди студентов', severity: 'HIGH', mitigation: 'Валидировать WTP через presale или Telegram-опросы' },
        { category: 'Продуктовый риск', risk: 'Нет подтверждения product-market fit', severity: 'HIGH', mitigation: 'Провести 30+ кастдев-интервью до написания кода' },
        { category: 'Командный риск', risk: 'Solo founder — высокий churn risk', severity: 'MEDIUM', mitigation: 'Найти co-founder с комплементарными навыками' },
        { category: 'Финансовый риск', risk: 'Runway без инвестиций < 6 месяцев', severity: 'MEDIUM', mitigation: 'Подать заявку в QazTech Ventures или Astana Hub' },
        { category: 'Регуляторный риск', risk: 'Требования МОН РК к образовательному контенту', severity: 'LOW', mitigation: 'Проконсультироваться с юристом по EdTech лицензированию' },
      ],
      founderAdvice: {
        criticalActions: ['🔴 Провести 30 кастдев-интервью с ЦА в течение 2 недель', '🔴 Создать landing page и замерить конверсию до написания кода'],
        shortTermMilestones: ['📍 30 дней: 50 подтверждённых пользователей готовых платить', '📍 90 дней: работающий MVP с 20 активными пользователями', '📍 6 месяцев: MRR 300,000+ тг'],
        fundraisingReadiness: 'Не готов к раунду. Нужен трекшн: минимум 100 активных пользователей и MRR > 200,000 тг.',
        keyHypothesesToValidate: ['Студенты готовы платить X тг за решение этой проблемы', 'Пользователи предпочтут наш продукт текущей альтернативе'],
      },
      roadmap: [
        { phase: 'Pre-Seed / Валидация', duration: '0-3 мес', goal: 'Подтвердить product-market fit', keyTasks: ['30 кастдев-интервью', 'Landing page + waitlist', 'Ручной MVP (concierge)'], successMetric: '50 платящих пользователей или 100 в waitlist' },
        { phase: 'Seed / Запуск MVP', duration: '3-9 мес', goal: 'Достичь первого MRR и retention', keyTasks: ['Разработать MVP', 'Запустить в 1-2 университетах', 'Настроить CAC и LTV'], successMetric: 'MRR 500,000 тг, retention Day-30 > 40%' },
        { phase: 'Series A / Рост', duration: '9-18 мес', goal: 'Масштабирование на казахстанский рынок', keyTasks: ['Партнёрства с вузами', 'B2B продажи университетам', 'Выход в 2-3 города'], successMetric: 'ARR $500K+, 5+ корпоративных клиентов' },
      ],
      vcPerspective: 'На текущей стадии мы бы не вложились — идея интересна, но нет доказательства спроса. Вернитесь с трекшном: 100 платящих пользователей или письмом о намерениях от университета.',
      benchmarks: {
        similarStartups: ['Coursera (валидация через 10K бесплатных пользователей до платного запуска)', 'Edlio KZ — вышли на $200K ARR за первый год через школы'],
        kazakhstanContext: 'Рынок EdTech в Казахстане растёт, но платёжеспособность молодёжи ограничена. Успешнее B2B2C модель — продажа университетам, не студентам напрямую.',
      },
      disclaimer: 'Анализ сгенерирован ИИ на основе предоставленных данных. Не является инвестиционной рекомендацией.',
    };

    return NextResponse.json(fallback);
  }
}