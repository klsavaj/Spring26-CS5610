# Step 1 — Getting Started with React

**MDN Reference:** [Getting started with React](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Frameworks_libraries/React_getting_started)

---

## Prerequisites

- Node.js v18 or later (ideally v20 LTS)
- npm (comes with Node)

Verify your Node version:

```bash
node -v
```

---

## 1. Scaffold the project with Vite

Create the app in `./moz-todo-react`

```bash
npm create vite@latest moz-todo-react -- --template react
```

`cd` into the newly created project directory

```bash
cd moz-todo-react
```

Install dependencies:

```bash
npm install
```

Start the dev server to confirm the default app works:

```bash
npm run dev -- --open --port 3000
```

You should see the default Vite + React boilerplate in the browser. Stop the server (`Ctrl+C`) before making edits.

---

## 2. Update `package.json` — dev script

Add `--open --port 3000` so `npm run dev` opens the browser automatically:

```json
"dev": "vite --open --port 3000",
```

---

## 3. Update `index.html` — page title

Change the `<title>` tag so the browser tab has a meaningful name:

```html
<title>Moz Todo React</title>
```

---

## 4. Replace `src/App.jsx` — clean up and add props

Delete the Vite boilerplate entirely. Replace with the cleaned-up component from the tutorial's "Component props" section:

```jsx
import "./App.css";

function App(props) {
  return (
    <>
      <header>
        <h1>Hello, {props.subject}!</h1>
        <button type="button" className="primary">
          Click me!
        </button>
      </header>
    </>
  );
}

export default App;
```

Key things this demonstrates:
- `props` is an object passed in from the parent
- `{props.subject}` is a JavaScript expression embedded in JSX using curly braces
- `className` is used instead of `class` (since `class` is a reserved word in JavaScript)
- `<>...</>` is a React Fragment — lets you return multiple elements without an extra wrapper `<div>`
- The function is named `App` in PascalCase — required for React to recognize it as a component

---

## 5. Update `src/main.jsx` — pass a prop

Pass `subject="Clarice"` to `<App />` so the component receives data from its parent:

```jsx
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App subject="Clarice" />
  </StrictMode>,
);
```

Key things to note:
- `createRoot()` mounts the React app into the `<div id="root">` in `index.html`
- `<StrictMode>` enables extra development-time warnings
- Props are passed as JSX attributes — `subject="Clarice"` becomes `props.subject` inside `App`

---

## 6. Verify

Run the dev server:

```bash
npm run dev
```

The browser should open at `http://localhost:3000` and show:

> **Hello, Clarice!**
> [Click me!]

Open the browser's developer console — you won't see a `console.log` in this final version, but you can temporarily add `console.log(props)` inside `App` to confirm the props object is `{ subject: "Clarice" }`.

---

## What the tutorial covers on this page

| Concept | Example |
|---|---|
| JSX syntax | `<h1>Hello, World!</h1>` |
| Embedding JS expressions | `{props.subject}` |
| `className` instead of `class` | `className="primary"` |
| React Fragments | `<>...</>` |
| Component props | `<App subject="Clarice" />` |
| `useState` hook | Shown in the default boilerplate (removed in cleanup) |
| `StrictMode` | Wraps `<App />` in `main.jsx` |

---

## Project structure after this step

```
mdn-tutorial/
├── index.html          ← title updated
├── package.json        ← dev script updated
├── src/
│   ├── App.jsx         ← replaced with clean component
│   ├── App.css         ← unchanged (Vite default)
│   ├── main.jsx        ← subject prop added
│   ├── index.css       ← unchanged (Vite default)
│   └── assets/
│       └── react.svg
├── public/
│   └── vite.svg
└── vite.config.js
```
