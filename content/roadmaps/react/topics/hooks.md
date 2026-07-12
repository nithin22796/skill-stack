---
title: "Hooks"
resources:
  - title: "Hooks reference (react.dev)"
    url: "https://react.dev/reference/react/hooks"
---

Hooks let function components use state and other React features without writing
a class. The most common one is `useState`:

```jsx
function Counter() {
  const [count, setCount] = useState(0);
  return <button onClick={() => setCount(count + 1)}>{count}</button>;
}
```

Hooks must always be called in the same order on every render — never inside
conditionals, loops, or nested functions.
