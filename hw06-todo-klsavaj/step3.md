# Step 3 — Componentizing our React App

**MDN Reference:** [Componentizing our React app](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Frameworks_libraries/React_components)

---

## Overview

This step breaks the monolithic `App.jsx` from step 2 into three reusable components: `Todo`, `Form`, and `FilterButton`. It also introduces rendering lists with `.map()` and passing structured data as props from `main.jsx`.

---

## 1. Create the components directory and files

```bash
mkdir src/components
touch src/components/Todo.jsx
touch src/components/Form.jsx
touch src/components/FilterButton.jsx
```

---

## 2. Create `src/components/Todo.jsx`

Extract the todo item markup from `App.jsx` into its own component. It accepts three props: `id`, `name`, and `completed`:

```jsx
function Todo(props) {
  return (
    <li className="todo stack-small">
      <div className="c-cb">
        <input id={props.id} type="checkbox" defaultChecked={props.completed} />
        <label className="todo-label" htmlFor={props.id}>
          {props.name}
        </label>
      </div>
      <div className="btn-group">
        <button type="button" className="btn">
          Edit <span className="visually-hidden">{props.name}</span>
        </button>
        <button type="button" className="btn btn__danger">
          Delete <span className="visually-hidden">{props.name}</span>
        </button>
      </div>
    </li>
  );
}

export default Todo;
```

Note: `defaultChecked={props.completed}` uses the `completed` prop (a boolean) to set the initial checkbox state.

---

## 3. Create `src/components/Form.jsx`

Extract the `<form>` from `App.jsx`:

```jsx
function Form() {
  return (
    <form>
      <h2 className="label-wrapper">
        <label htmlFor="new-todo-input" className="label__lg">
          What needs to be done?
        </label>
      </h2>
      <input
        type="text"
        id="new-todo-input"
        className="input input__lg"
        name="text"
        autoComplete="off"
      />
      <button type="submit" className="btn btn__primary btn__lg">
        Add
      </button>
    </form>
  );
}

export default Form;
```

---

## 4. Create `src/components/FilterButton.jsx`

Extract a single filter button. For now it has no props — all three filter buttons will look identical until step 5:

```jsx
function FilterButton() {
  return (
    <button type="button" className="btn toggle-btn" aria-pressed="true">
      <span className="visually-hidden">Show </span>
      <span>all </span>
      <span className="visually-hidden"> tasks</span>
    </button>
  );
}

export default FilterButton;
```

---

## 5. Update `src/main.jsx` — add a data array

Add a `DATA` array above `createRoot()` and pass it to `<App />` as a `tasks` prop:

```jsx
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";

const DATA = [
  { id: "todo-0", name: "Eat", completed: true },
  { id: "todo-1", name: "Sleep", completed: false },
  { id: "todo-2", name: "Repeat", completed: false },
];

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App tasks={DATA} />
  </StrictMode>,
);
```

The `// eslint-disable-next-line` comment shown in the tutorial suppresses an ESLint warning about the `DATA` constant using uppercase — you can include it or leave it out.

---

## 6. Replace `src/App.jsx` — use all three components and map over tasks

Import the three new components. Use `.map()` to render a `<Todo />` for each item in `props.tasks`. Replace the hardcoded form and filter buttons with `<Form />` and `<FilterButton />`:

```jsx
import Form from "./components/Form";
import FilterButton from "./components/FilterButton";
import Todo from "./components/Todo";

function App(props) {
  const taskList = props.tasks?.map((task) => (
    <Todo
      id={task.id}
      name={task.name}
      completed={task.completed}
      key={task.id}
    />
  ));
  return (
    <div className="todoapp stack-large">
      <h1>TodoMatic</h1>
      <Form />
      <div className="filters btn-group stack-exception">
        <FilterButton />
        <FilterButton />
        <FilterButton />
      </div>
      <h2 id="list-heading">3 tasks remaining</h2>
      <ul
        role="list"
        className="todo-list stack-large stack-exception"
        aria-labelledby="list-heading">
        {taskList}
      </ul>
    </div>
  );
}

export default App;
```

Key things to note:
- `props.tasks?.map(...)` — the `?.` optional chaining guard prevents a crash if `tasks` is undefined
- `key={task.id}` — React requires a unique `key` prop on each element in a list so it can efficiently update the DOM; `key` is not accessible inside the component as a prop
- The `<FilterButton />` components are still identical placeholders; they'll get props in a later step

---

## 7. Verify

Run the dev server:

```bash
npm run dev
```

The app should look identical to step 2 — same layout, same three tasks. The difference is structural: the UI is now built from components and driven by data rather than hardcoded HTML.

---

## What the tutorial covers on this page

| Concept | Example |
|---|---|
| Extracting components | `Todo`, `Form`, `FilterButton` in `src/components/` |
| Passing multiple props | `<Todo id={} name={} completed={} />` |
| Boolean prop | `completed` (no `={true}` needed, but shown with `defaultChecked`) |
| Rendering lists with `.map()` | `props.tasks?.map((task) => <Todo ... />)` |
| The `key` prop | `key={task.id}` — required on list items, not a real prop |
| Optional chaining `?.` | Guards against undefined `tasks` |
| Data defined outside the component tree | `const DATA = [...]` in `main.jsx` |

---

## Files changed in this step

```
mdn-tutorial/
├── src/
│   ├── App.jsx                       ← uses components + .map()
│   ├── main.jsx                      ← adds DATA array, passes tasks prop
│   └── components/                   ← new directory
│       ├── Todo.jsx                  ← new file
│       ├── Form.jsx                  ← new file
│       └── FilterButton.jsx          ← new file
```
