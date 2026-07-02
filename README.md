# React + Vite

## What does "Keep Your Components Pure" mean?

A **pure component** is a component that:

1. **Always gives the same output for the same input (props and state).**
2. **Doesn't change anything outside itself while rendering.**

Think of it like a **math function**.

Example:

```text
2 + 3 = 5
```

No matter how many times you calculate it, the answer is always **5**.

A pure React component behaves the same way.

---

## Example of a pure component

```jsx id="pur01"
function Greeting({ name }) {
  return <h1>Hello, {name}</h1>;
}
```

If you pass:

```jsx id="pur02"
<Greeting name="Rahul" />
```

Output:

```text
Hello, Rahul
```

If you render it again with the same prop:

```jsx id="pur03"
<Greeting name="Rahul" />
```

Output is still:

```text
Hello, Rahul
```

Same input → Same output.

---

## Impure Component Example

```jsx id="imp01"
let count = 0;

function Counter() {
  count++;
  return <h1>{count}</h1>;
}
```

First render:

```text
1
```

Second render:

```text
2
```

Third render:

```text
3
```

Even though no props changed, the output changes because the component modifies a variable outside itself.

This is an **impure component**.

---

## Another bad example

```jsx id="imp02"
let users = [];

function App() {
  users.push("Rahul");

  return <h1>{users.length}</h1>;
}
```

Every render adds another user.

```text
First render  → 1
Second render → 2
Third render  → 3
```

The component changes external data during rendering, which can lead to bugs.

---

## Correct way

If you need to update data, do it in response to an event or by using React state—not while rendering.

```jsx id="pur04"
import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <>
      <h1>{count}</h1>
      <button onClick={() => setCount(count + 1)}>
        Increase
      </button>
    </>
  );
}
```

Now the component only changes when the user clicks the button.

---

## Why should components be pure?

Pure components help React:

* Predict what should be displayed.
* Update the UI efficiently.
* Avoid unexpected bugs.
* Make your code easier to understand and test.

---

## Easy rule to remember

**During rendering, a component should only read props and state and return JSX. It should not change variables, modify objects outside itself, make API calls, or perform other side effects.**

---

## Real-life analogy

Imagine a vending machine.

* You press **Tea** → You always get **Tea**.
* You press **Coffee** → You always get **Coffee**.

The machine doesn't randomly give you juice.

A pure React component works the same way:

```text
Same props + Same state
        ↓
Same UI
```

That's what React means by **keeping your components pure**.
