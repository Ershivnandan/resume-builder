# Resume Builder Frontend

A modern, AI-powered resume builder application built with Next.js, TypeScript, and Tailwind CSS. Create professional resumes with instant ATS score checking and optimization.

## Features

- **Professional Resume Builder** - Create ATS-friendly resumes with ease
- **Instant ATS Score** - Get real-time feedback on resume compatibility
- **Modern UI** - Built with shadcn/ui components and Tailwind CSS
- **Theme Support** - Light and dark themes with smooth transitions
- **3D Background** - Interactive Vanta.js HALO background effect
- **State Management** - Redux Toolkit for global state, TanStack Query for server state
- **Type Safety** - Full TypeScript support with strict type checking

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18 or higher)
- **pnpm** (v8 or higher) - Package manager

### Installing pnpm

If you don't have pnpm installed:

```bash
npm install -g pnpm
```

## Installation

1. **Clone the repository**

```bash
git clone <repository-url>
cd resume-builder-fe
```

2. **Install dependencies**

```bash
pnpm install
```

3. **Set up environment variables** (if needed)

Create a `.env.local` file in the root directory:

```env
# Add your environment variables here
# Example:
# NEXT_PUBLIC_API_URL=http://localhost:3000/api
```

## Running the Project

### Development Mode

Start the development server:

```bash
pnpm dev
```

The application will be available at [http://localhost:3000](http://localhost:3000)

### Production Build

Build the project for production:

```bash
pnpm build
```

Start the production server:

```bash
pnpm start
```

### Other Commands

- **Lint code**: `pnpm lint`
- **Type check**: `pnpm type-check` (if configured)

## Project Structure

```
resume-builder-fe/
├── src/
│   ├── app/                 # Next.js app router pages
│   │   ├── layout.tsx       # Root layout
│   │   ├── page.tsx         # Home page
│   │   └── globals.css      # Global styles
│   ├── components/          # React components
│   │   ├── ui/              # shadcn/ui components
│   │   └── block/           # Custom feature components
│   ├── providers/           # Context providers (Redux, Query, Theme)
│   ├── hooks/               # Custom React hooks
│   │   └── queries/         # TanStack Query hooks
│   ├── services/            # API service classes
│   ├── types/               # TypeScript types and interfaces
│   ├── utils/               # Utility functions
│   └── redux/               # Redux store and slices
├── public/                  # Static assets
├── .prettierrc              # Prettier configuration
├── components.json          # shadcn/ui configuration
├── next.config.js           # Next.js configuration
├── package.json             # Dependencies and scripts
├── tsconfig.json            # TypeScript configuration
└── tailwind.config.js       # Tailwind CSS configuration
```

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **UI Components**: shadcn/ui
- **State Management**: 
  - Redux Toolkit (Global state)
  - TanStack Query (Server state)
- **Animations**: Framer Motion
- **Theme**: next-themes
- **3D Effects**: Vanta.js (HALO)
- **HTTP Client**: Axios
- **Storage**: IndexedDB (idb-keyval)

## Configuration

### Path Aliases

The project uses TypeScript path aliases for clean imports:

- `@types` → `src/types/index`
- `@services` → `src/services/index`
- `@utils` → `src/utils/index`
- `@redux` → `src/redux/store`
- `@hooks` → `src/hooks/queries/index`
- `@components` → `src/components/index`
- `@providers` → `src/providers/index`
- `@slices` → `src/redux/Slices/index`
- `@/*` → `src/*`

### Theme Configuration

Themes are configured in `src/app/globals.css`:
- **Light Theme**: White background, purple/pink accents
- **Dark Theme**: Dark background, purple/pink accents

## Code Style

The project follows these coding standards:

- **No semicolons** (Prettier configured)
- **Single quotes** for strings
- **2 spaces** for indentation
- **Absolute imports only** (use path aliases)
- **Minimal comments** (prefer self-explanatory code)
- **TypeScript strict mode** enabled

## Development Guidelines

### Adding New Features

1. **Types**: Add types in `src/types/` and export through `index.ts`
2. **Services**: Create service classes in `src/services/` extending `APIService`
3. **Hooks**: Add TanStack Query hooks in `src/hooks/queries/`
4. **Components**: Place UI components in `src/components/ui/` or `src/components/block/`
5. **Redux**: Add slices in `src/redux/Slices/`

### Best Practices

- Use TanStack Query for all API calls (avoid `useEffect` for data fetching)
- Keep components small and focused
- Use TypeScript types from `@types` alias
- Follow the project's folder structure
- Export through index files for clean imports

## Troubleshooting

### Common Issues

**Port already in use:**
```bash
# Kill the process using port 3000
# Windows:
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Mac/Linux:
lsof -ti:3000 | xargs kill
```

**Dependencies not installing:**
```bash
# Clear cache and reinstall
rm -rf node_modules pnpm-lock.yaml
pnpm install
```

**TypeScript errors:**
```bash
# Restart TypeScript server in your IDE
# Or run:
pnpm type-check
```

## License

[Add your license information here]

## Contributors

[Add contributor information here]

## Support

For issues and questions, please open an issue in the repository.

---

**Note**: This project uses `pnpm` as the package manager. Make sure to use `pnpm` commands instead of `npm` or `yarn`.
