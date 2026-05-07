# hw-todo

A step-by-step companion to the [MDN React Todo tutorial series](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Frameworks_libraries). Each step file gives precise instructions for completing that page of the tutorial, including exact file contents, terminal commands, and explanations of key concepts.

---

# EXERCISE — Extending a Component with a New Prop

First, complete the instructions in step1.md, step2.md and step3.md.

Once you've broken the app into components and wired it up to data, practice the same pattern 
by adding a new piece of data that flows from `main.jsx` all the way through to the rendered output.

---

## Goal

Add a `due` field to each task that displays when it's due. The result should look something like:

```
☑ Eat
  Due: Today

☐ Sleep
  Due: Tonight

☐ Repeat
  Due: Tomorrow
```

---

## Requirements

1. **Add a `due` field to each item in the `DATA` array in `main.jsx`:**
   - Eat → `"Today"`
   - Sleep → `"Tonight"`
   - Repeat → `"Tomorrow"`

2. **Update `Todo.jsx`** to accept the `due` prop and render it below the task label as a `<span>`.

3. **Update `App.jsx`** to pass `due={task.due}` when rendering each `<Todo />`.

---

## Hints

<details>
<summary>Hint 1 — DATA array</summary>

Each object in `DATA` needs a new `due` key:

```jsx
{ id: "todo-0", name: "Eat", completed: true, due: "Today" }
```

</details>

<details>
<summary>Hint 2 — Rendering the prop in Todo.jsx</summary>

Add a `<span>` inside the label `<div>`, after the existing `<label>`:

```jsx
<span className="due">Due: {props.due}</span>
```

</details>

<details>
<summary>Hint 3 — Passing the prop in App.jsx</summary>

The `.map()` in `App.jsx` needs one more line:

```jsx
<Todo
  id={task.id}
  name={task.name}
  completed={task.completed}
  due={task.due}
  key={task.id}
/>
```

</details>

---

## What this reinforces

- Data flows **down** through the component tree: `DATA` → `App` → `Todo`
- Adding a new prop requires changes in three places: the data source, the parent that passes it, and the child that uses it
- The component itself doesn't care where the data comes from — it just reads from `props`
- Adding a task to `DATA` (try it!) renders a new row automatically, with no changes to any component

---

## Prerequisites

- [Node.js](https://nodejs.org/) v18 or later (v20 LTS recommended)
- npm (comes with Node)
- Familiarity with HTML, CSS, and JavaScript basics

---

## Steps

| Step | Instructions | MDN Page | What's covered |
|------|-------------|----------|----------------|
| 1 | [step1.md](step1.md) | [Getting started with React](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Frameworks_libraries/React_getting_started) | Vite scaffold, JSX syntax, props |
| 2 | [step2.md](step2.md) | [Beginning our React todo list](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Frameworks_libraries/React_todo_list_beginning) | Static UI, full CSS, accessibility attributes |
| 3 | [step3.md](step3.md) | [Componentizing our React app](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Frameworks_libraries/React_components) | Todo, Form, FilterButton components; `.map()` |

---

## Notes

- These instructions use **Vite** as the build tool, consistent with the current MDN tutorial. Older versions of the tutorial used Create React App, which is no longer recommended.
- Each step file shows the **final state** of every modified file, so you can check your work at any point.
- Step 1 walks you through scaffolding the project from scratch. Steps 2–6 build on the result of the previous step.
