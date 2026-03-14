# FlipFinder Pro

[![[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/johnlohr-maker/flipsight-iq)]](https://deploy.workers.cloudflare.com)

A production-ready full-stack application built on Cloudflare Workers, featuring a React frontend with shadcn/ui, Tanstack Query, Tailwind CSS, and a Hono-powered backend with Durable Objects for scalable entity storage (users, chats, messages).

## Features

- **Full-Stack Architecture**: Serverless backend with Cloudflare Workers and Durable Objects for stateful entities.
- **Real-Time Chat Demo**: CRUD operations for users, chat boards, and messages with indexed listing and pagination.
- **Modern UI**: shadcn/ui components, Tailwind CSS, dark mode support, responsive design.
- **Type-Safe**: End-to-end TypeScript with shared types between frontend and worker.
- **Data Persistence**: Global Durable Object acting as a KV-like store with CAS for concurrency, prefix indexes for efficient listing.
- **API-First**: RESTful endpoints with CORS, error handling, and pagination.
- **Development Ready**: Hot reload, Bun support, Vite for fast builds.
- **Production Optimized**: Cloudflare deployment, observability enabled.

## Tech Stack

- **Frontend**: React 18, TypeScript, Vite, Tanstack Query, shadcn/ui, Tailwind CSS, Lucide icons, Framer Motion, Sonner (toasts), React Router.
- **Backend**: Cloudflare Workers, Hono, Durable Objects (GlobalDurableObject with indexing).
- **Data**: SQLite-backed Durable Objects for entities (UserEntity, ChatBoardEntity).
- **Tools**: Bun (package manager), Wrangler (deployment), ESLint, TypeScript 5.

## Quick Start

### Prerequisites

- [Bun](https://bun.sh) (v1.1+)
- [Cloudflare Account](https://dash.cloudflare.com) with Workers enabled
- [Wrangler CLI](https://developers.cloudflare.com/workers/wrangler/install/) (included via `bun install`)

### Installation

1. Clone the repository.
2. Install dependencies:

   ```bash
   bun install
   ```

3. (Optional) Generate Worker types:

   ```bash
   bun run cf-typegen
   ```

### Development

- Start the development server (frontend + worker proxy):

  ```bash
  bun dev
  ```

  Opens at `http://localhost:3000` (or `$PORT`).

- In production mode preview:

  ```bash
  bun run preview
  ```

### Build

```bash
bun run build
```

Builds the app for production to `dist/`.

## Usage

### API Endpoints

All APIs under `/api/` with JSON responses `{ success: boolean, data?: T, error?: string }`.

- `GET /api/health` - Health check.
- `GET/POST /api/users` - List/create users (supports `?cursor` & `?limit` pagination).
- `DELETE /api/users/:id` & `POST /api/users/deleteMany` - Delete users.
- `GET/POST /api/chats` - List/create chats.
- `GET/POST /api/chats/:chatId/messages` - List/send messages in a chat.
- `DELETE /api/chats/:id` & `POST /api/chats/deleteMany` - Delete chats.
- `POST /api/client-errors` - Client-side error reporting.

Example with `fetch`:

```ts
// List users
const users = await api<User[]>('/api/users?limit=10');

// Create user
const newUser = await api<User>('/api/users', {
  method: 'POST',
  body: JSON.stringify({ name: 'John Doe' })
});
```

Frontend uses `src/lib/api-client.ts` wrapper with Tanstack Query.

### Frontend Customization

- Replace `src/pages/HomePage.tsx` with your app.
- Add routes in `src/main.tsx`.
- Use shadcn/ui components (pre-installed).
- Shared types: `shared/types.ts`.
- Hooks: `useTheme`, `useIsMobile`.

### Backend Customization

- Add routes in `worker/user-routes.ts` (auto-loaded).
- Extend entities in `worker/entities.ts` using `IndexedEntity`.
- Core utils: `worker/core-utils.ts` (DO NOT MODIFY).

## Deployment

1. **Login to Cloudflare**:

   ```bash
   wrangler login
   ```

2. **Deploy** (builds + deploys worker + assets):

   ```bash
   bun run deploy
   ```

3. **Configure bindings** (if needed): Edit `wrangler.jsonc`.

4. **Custom Domain**: Use Cloudflare Pages or Workers routing.

[![[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/johnlohr-maker/flipsight-iq)]](https://deploy.workers.cloudflare.com)

Production URL: `https://flipfinder-pro-je1x0ikpgl2p_gyhgl8wo.<your-subdomain>.workers.dev`.

**Observability**: Metrics, logs, and traces enabled automatically.

## Customization Guide

- **Sidebar**: Edit `src/components/app-sidebar.tsx` or use `AppLayout` conditionally.
- **Theme**: Toggle via `ThemeToggle`, CSS vars in `src/index.css`.
- **Seed Data**: `shared/mock-data.ts` auto-seeds on first request.
- **Error Handling**: Global `ErrorBoundary`, client error reporting.

## Scripts

| Script | Description |
|--------|-------------|
| `bun dev` | Start dev server |
| `bun build` | Build for production |
| `bun lint` | Lint codebase |
| `bun preview` | Preview production build |
| `bun deploy` | Deploy to Cloudflare |
| `bun cf-typegen` | Generate Worker types |

## Contributing

1. Fork & clone.
2. `bun install`.
3. `bun dev`.
4. Add routes/entities/UI.
5. PR with tests/docs.

## License

MIT. See [LICENSE](LICENSE) for details.