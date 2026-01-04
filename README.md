# Markdown Editor + Previewer

A small React + Vite + TypeScript app with a Markdown editor and live preview.

Features
- React 19+ with modern patterns
- Routing via TanStack Router
- Markdown parsing with Marked.js and sanitization with DOMPurify
- Tailwind CSS for styling and shadcn-like small UI components
- Accessible markup and keyboard shortcut for bold (Ctrl/Cmd+B)


Setup (Windows PowerShell)

1. Install dependencies:

```powershell
npm install
```

2. Start the dev server:

```powershell
npm run dev
```

Developer notes & next steps

- This scaffold provides a minimal, accessible Markdown editor + preview built with React 19+, Marked.js, DOMPurify, Tailwind CSS, and small shadcn-style UI components under `src/components/ui`.
- To get full type safety and a clean editor experience, install the following dev types if desired:

```powershell
npm install -D @types/react @types/react-dom @types/dompurify
```

- Tailwind CSS requires PostCSS processing. If you see editor/IDE warnings for `@tailwind` or `@apply`, ensure your editor is configured to use the project's PostCSS/Tailwind setup or run the dev server which will process CSS.
- TanStack Router is used in `src/router.tsx`. If you prefer a lighter setup you can replace routing with simple anchors and client-side history.

Accessibility

- The editor uses semantic labels and an `aria-live="polite"` preview container for screen-reader updates.
- There is a keyboard shortcut (Ctrl/Cmd+B) to insert bold markup.

Where to customize

- UI primitives: `src/components/ui/*`
- Pages: `src/pages/Home.tsx`, `src/pages/Editor.tsx`
- Router: `src/router.tsx`

