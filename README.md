# WonderWorld AI App

A full-stack monorepo that powers an AI chatbot for the fictional **WonderWorld** theme park and provides AI-generated summaries of product reviews. Built with **Bun**, **React**, **Express**, **Prisma**, and multiple LLM providers.

## Features

- **Theme park chatbot** — Ask questions about WonderWorld (tickets, rides, hours, dining, and more). Powered by OpenAI with conversation memory across messages.
- **Product reviews API** — Fetch reviews for a product and generate short AI summaries of customer feedback.
- **Cached summaries** — Review summaries are stored in the database and reused for 7 days before regeneration.
- **Modern UI** — React 19, Tailwind CSS 4, shadcn/ui components, and TanStack Query for data fetching.

## Tech Stack

| Layer    | Technologies |
| -------- | -------------- |
| Runtime  | [Bun](https://bun.sh) |
| Frontend | React 19, Vite, Tailwind CSS 4, TanStack Query, Axios |
| Backend  | Express 5, Zod |
| Database | MySQL, Prisma 7 |
| AI       | OpenAI (chat), Ollama + TinyLlama (review summaries) |

## Project Structure

```
next-bun-ai-powered-app/
├── index.ts                 # Runs client + server concurrently in dev
├── packages/
│   ├── client/              # React frontend (Vite)
│   │   └── src/
│   │       ├── components/
│   │       │   ├── chat/    # Chatbot UI
│   │       │   └── reviews/ # Review list & summarization UI
│   │       └── ...
│   └── server/              # Express API
│       ├── controllers/
│       ├── services/
│       ├── repositories/
│       ├── llm/             # LLM clients & prompt templates
│       ├── lib/prisma.ts    # Shared Prisma client (MySQL adapter)
│       └── prisma/          # Schema & migrations
└── package.json
```

## Prerequisites

- [Bun](https://bun.sh) v1.3+
- **MySQL** database (local or remote)
- **OpenAI API key** — required for the chatbot
- **Ollama** — required for review summarization ([install Ollama](https://ollama.com), then pull the model):

  ```bash
  ollama pull tinyllama
  ```

## Getting Started

### 1. Install dependencies

From the repository root:

```bash
bun install
```

### 2. Configure environment variables

Copy the example env file and fill in your values:

```bash
cp packages/server/.env.example packages/server/.env
```

| Variable         | Description                                      |
| ---------------- | ------------------------------------------------ |
| `OPENAI_API_KEY` | OpenAI API key for the chatbot                   |
| `PORT`           | Server port (default: `8000` in dev)             |
| `DATABASE_URL`   | MySQL connection string, e.g. `mysql://user:password@localhost:3306/db_name` |

Optional:

| Variable   | Description                          |
| ---------- | ------------------------------------ |
| `HF_TOKEN` | Hugging Face token (reserved for future use) |

### 3. Set up the database

From `packages/server`:

```bash
cd packages/server
bun run db:migrate
bun run db:generate
```

`db:migrate` applies Prisma migrations. `db:generate` creates the typed client in `packages/server/generated/prisma`.

### 4. Run the app

From the repository root:

```bash
bun run dev
```

This starts both services:

| Service | URL                     |
| ------- | ----------------------- |
| Client  | http://localhost:5173   |
| Server  | http://localhost:8000   |

You can also run them separately:

```bash
bun run dev:client   # frontend only
bun run dev:server   # backend only
```

The Vite dev server proxies `/api` requests to the backend (`http://localhost:8000` by default).

## API Reference

| Method | Endpoint                              | Description                          |
| ------ | ------------------------------------- | ------------------------------------ |
| `GET`  | `/api/hello`                          | Health-style JSON response           |
| `POST` | `/api/chat`                           | Send a message to the WonderWorld bot |
| `GET`  | `/api/products/:id/reviews`           | Get reviews and cached summary       |
| `POST` | `/api/products/:id/reviews/summarize` | Generate or return a review summary |

### `POST /api/chat`

```json
{
  "prompt": "What are the park hours?",
  "conversationId": "550e8400-e29b-41d4-a716-446655440000"
}
```

Response:

```json
{
  "message": "WonderWorld's main park is open from 9:00 AM to 10:00 PM..."
}
```

## Scripts

### Root

| Script            | Description                        |
| ----------------- | ---------------------------------- |
| `bun run dev`     | Start client and server together   |
| `bun run dev:client` | Start Vite dev server           |
| `bun run dev:server` | Start Express API with watch    |
| `bun run format`  | Format code with Prettier          |

### Server (`packages/server`)

| Script               | Description              |
| -------------------- | ------------------------ |
| `bun run dev`        | Start API with hot reload |
| `bun run db:migrate` | Run Prisma migrations    |
| `bun run db:generate`| Regenerate Prisma client |

### Client (`packages/client`)

| Script            | Description              |
| ----------------- | ------------------------ |
| `bun run dev`     | Start Vite dev server    |
| `bun run build`   | Type-check and build     |
| `bun run preview` | Preview production build |
| `bun run lint`    | Run ESLint               |

## Development Notes

- **Prisma 7** — Connection URLs live in `prisma.config.ts`, not the schema file. The runtime client uses `@prisma/adapter-mariadb` via `lib/prisma.ts`.
- **Conversation state** — Chat history is tracked in memory on the server using OpenAI response IDs. Restarting the server clears conversation context.
- **Review summaries** — Generated via Ollama locally. Ensure Ollama is running before calling the summarize endpoint.
- **Pre-commit hooks** — Husky runs lint-staged (Prettier) on staged files.

## License

Private project.
