# AI DevHub

AI DevHub is a frontend-only developer workspace built with React, Vite, TypeScript, and Tailwind CSS. It gives you a set of AI-powered utilities for everyday development work from a single interface, with data persisted locally in the browser.

## Features

- AI Chatbot for general developer conversations
- Code Reviewer for code analysis and improvement suggestions
- README Generator for project documentation drafts
- Bug Fixer for debugging and repair suggestions
- DSA Helper for data structures and algorithms support
- Regex Generator for converting plain English into regex patterns
- SQL Generator for turning natural language into SQL queries
- Notes Summarizer for condensing long notes and text
- Light and dark theme support
- Local persistence with Zustand and `localStorage`

## Tech Stack

- React 19
- TypeScript
- Vite
- Tailwind CSS
- Framer Motion
- React Router
- Zustand
- Monaco Editor
- Gemini API

## Prerequisites

Before you start, make sure you have:

- Node.js 18 or newer
- npm 9 or newer
- A Gemini API key from Google AI Studio

## Installation

```bash
git clone https://github.com/Parmarprashant/aiDevHub.git
cd aidevhub
npm install
```

## Run Locally

Start the development server:

```bash
npm run dev
```

Open `http://localhost:5173` in your browser.

## Configure The Gemini API Key

This app does not require a backend or `.env` file for local usage. Instead, the Gemini API key is entered from the UI and stored in browser `localStorage`.

1. Open the app in the browser.
2. Go to `Settings`.
3. Paste your Gemini API key.
4. Click `Save API Key`.

After that, all AI tools in the app will use the saved key.

## Available Scripts

```bash
npm run dev
```

Runs the Vite development server.

```bash
npm run build
```

Creates a production build in `dist/`.

```bash
npm run preview
```

Serves the production build locally for verification.

```bash
npm run lint
```

Runs ESLint across the project.

## How To Use The App

After adding your API key, you can use the tools from the sidebar:

- `Dashboard`: overview of the available tools
- `Chatbot`: ask general coding or product questions
- `Code Reviewer`: paste code and request review feedback
- `README Generator`: describe a project and generate documentation
- `Bug Fixer`: share broken code and get suggested fixes
- `DSA Helper`: ask for explanations, approaches, and examples
- `Regex Generator`: describe a pattern in English and generate regex
- `SQL Generator`: describe a query in plain language and convert it to SQL
- `Notes Summarizer`: summarize long notes, articles, or study material
- `Settings`: manage the Gemini API key, theme, and local app data

## Project Structure

```text
src/
|-- components/   Reusable layout and UI components
|-- hooks/        Custom React hooks
|-- pages/        Tool pages and route-level screens
|-- services/     Gemini API integration
|-- store/        Zustand app store and persistence
|-- styles/       Global styles
|-- types/        Shared TypeScript types
|-- utils/        Helper utilities
|-- App.tsx       App routes and layout wiring
|-- main.tsx      React entry point
```

## Build And Deploy

Create the production build:

```bash
npm run build
```

The generated assets will be written to `dist/`.

This project can be deployed to any static hosting platform that supports Vite builds, including:

- Vercel
- Netlify
- GitHub Pages
- Cloudflare Pages

Typical deployment settings:

- Build command: `npm run build`
- Output directory: `dist`

## Notes

- The app is frontend-only, so the Gemini API key is used directly from the browser.
- Stored chats, theme preference, and API key are persisted locally.
- Clearing app data from `Settings` resets the saved state.

## License

MIT
