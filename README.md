# payment-service (npm sample app) - this is test

A small Express API used to test AI-assisted CI onboarding with GitHub Copilot.

This repository deliberately has **no CI workflows**. The custom agent in
`.github/agents/ci-onboarding.agent.md` tells an AI agent how to create them by calling
the shared reusable workflows in `reuse-devops-workflows`.

## Endpoints

| Method | Path | Purpose |
| --- | --- | --- |
| GET | `/health` | Health check |
| GET | `/methods` | Supported payment methods |
| POST | `/fees` | Fee for `{ "amount": 200, "method": "CARD" }` |

## Run locally

```bash
npm ci
npm run lint
npm test
npm run build
npm start          # http://localhost:3000/health
```

Requires Node.js 20 or later.
