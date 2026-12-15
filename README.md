# Solyndis

AI analyst for student startups in Kazakhstan. It asks the founder questions first, then evaluates the idea the way an investor would.

![Home page](docs/screenshot.png)

## How it works

1. The founder describes the idea, the team, the audience and the business model.
2. The AI asks 3–4 clarifying questions.
3. The founder gets scores, risks and recommendations.

Past analyses and projects are kept in the browser.

**Status:** prototype. There are no accounts or database. Scores come from a language model and are not investment advice. Customer numbers, ratings and testimonials on the landing page are placeholders. The interface is in Russian.

## Stack

Next.js, React, TypeScript, OpenRouter

## Run

```bash
npm install
cp .env.example .env.local   # add your keys
npm run dev
```

Open http://localhost:3000.
