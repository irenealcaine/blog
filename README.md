# Blog de Irene

Personal blog built with React and Vite. Posts are stored in Firebase Firestore and rendered with rich text and syntax-highlighted code blocks.

Production URL: `https://blogdeirene.netlify.app/`

## Features

- Blog with a post list on the home page
- Individual post pages with Prism.js syntax highlighting
- Email/password authentication via Firebase Auth
- Create, edit, and delete posts (protected routes)
- Rich text editor with Quill
- Progressive Web App (manifest and installable)
- Per-page SEO metadata (title, description, canonical, Open Graph, JSON-LD)
- Responsive design with a dark, terminal-style theme

## Tech Stack

- [React](https://react.dev/) 18
- [Vite](https://vitejs.dev/)
- [Firebase](https://firebase.google.com/) (Firestore + Auth)
- [React Router](https://reactrouter.com/)
- [react-quill](https://github.com/zenoamaro/react-quill)
- [Prism.js](https://prismjs.com/)

## Requirements

- Node.js 18+
- pnpm

## Setup

1. Install dependencies:

   ```bash
   pnpm install
   ```

2. Create a `.env` file at the project root with your Firebase credentials:

   ```env
   VITE_FIREBASE_API_KEY=
   VITE_FIREBASE_AUTHDOMAIN=
   VITE_FIREBASE_PROJECT_ID=
   VITE_FIREBASE_STORAGE=
   VITE_FIREBASE_MESSAGING_ID=
   VITE_FIREBASE_APP_ID=
   ```

3. Run the development server:

   ```bash
   pnpm dev
   ```

## Scripts

| Command           | Description                           |
| ----------------- | ------------------------------------- |
| `pnpm dev`        | Start the development server          |
| `pnpm build`      | Build for production                  |
| `pnpm preview`    | Preview the production build locally  |
| `pnpm lint`       | Run ESLint                            |

## Project Structure

```text
src/
├── Components/    # Reusable UI components
├── Pages/         # Route-level pages
├── Context/       # Auth context provider
├── Firebase/      # Firebase configuration
├── hooks/         # Custom hooks (SEO metadata)
├── utils/         # Helper functions
├── constants/     # Site-wide constants
└── assets/        # Static assets and sample data
```
