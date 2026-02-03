# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Pinboard is a legal matter management prototype for lawyers to get an overview of a case. The single-page app displays:
- **Left panel**: Facts about the matter (client info, case details, dates)
- **Right section**: Grid of "pinned" items (documents, notes, emails, call transcripts)

## Tech Stack

- **Framework**: Next.js 16 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Components**: Shadcn UI (stored in `src/components/ui/`)
- **Icons**: Lucide React

## Commands

```bash
npm run dev      # Start dev server with Turbopack
npm run build    # Production build
npm run lint     # Run ESLint
```

## Project Structure

```
src/
├── app/              # Next.js App Router pages
├── components/
│   ├── ui/           # Shadcn UI primitives (do not edit directly)
│   └── matter/       # Matter-specific components
├── data/             # Mock data for prototyping
├── lib/              # Utilities (cn helper)
└── types/            # TypeScript type definitions
```

## Key Types

The core data model is in `src/types/matter.ts`:
- `Matter`: Main entity with facts and pinned items
- `PinnedItem`: Items pinned to a matter (document, note, email, call_transcript)
- `MatterFact`: Key-value pairs for matter details

## Adding Shadcn Components

```bash
npx shadcn@latest add [component-name]
```

## Design Integration

Figma MCP is configured for fetching design specs. Reference Figma designs when implementing UI changes.
