---
title: "JSX"
resources:
  - title: "JSX docs (react.dev)"
    url: "https://react.dev/learn/writing-markup-with-jsx"
---

JSX lets you write HTML-like markup inside JavaScript. Under the hood, it compiles
down to plain `React.createElement` calls — it's syntax sugar, not a new language.

```jsx
function Greeting() {
  return <h1>Hello, world!</h1>;
}
```

Any JavaScript expression can be embedded using curly braces:

```jsx
function Greeting({ name }) {
  return <h1>Hello, {name}!</h1>;
}
```
