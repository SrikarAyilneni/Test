# Task Manager

A small full-stack task manager used to demonstrate a working Cloud Agent
development environment. It has two workspaces:

- `server/` — an Express + TypeScript REST API with an in-memory task store.
- `client/` — a Vite + React + TypeScript single-page app.

## Prerequisites

- Node.js 22+
- npm 10+

## Getting started

Install all workspace dependencies from the repository root:

```bash
npm install
```

Run both the API and the web client together:

```bash
npm run dev
```

- Client (Vite dev server): http://localhost:5173
- API (Express): http://localhost:3001

The client proxies `/api/*` requests to the API, so open the client URL in a
browser and add, complete, and delete tasks to exercise the full stack.

You can also run each service on its own:

```bash
npm run dev:server   # API only, on port 3001
npm run dev:client   # Client only, on port 5173
```

## API

| Method | Path                    | Description            |
| ------ | ----------------------- | ---------------------- |
| GET    | `/api/health`           | Health/uptime check    |
| GET    | `/api/tasks`            | List tasks             |
| POST   | `/api/tasks`            | Create a task          |
| POST   | `/api/tasks/:id/toggle` | Toggle completion      |
| DELETE | `/api/tasks/:id`        | Delete a task          |

Example:

```bash
curl http://localhost:3001/api/tasks
curl -X POST http://localhost:3001/api/tasks \
  -H 'Content-Type: application/json' \
  -d '{"title":"Write docs"}'
```

## Checks

```bash
npm run typecheck   # Type-check both workspaces
npm test            # Run the server unit tests
npm run build       # Production build of both workspaces
```

## Cloud Agent environment

`.cursor/environment.json` configures the Cloud Agent environment:

- `install`: `npm install` (installs all workspace dependencies)
- `terminals`: runs the API (`dev:server`) and client (`dev:client`) as
  long-running dev servers.
