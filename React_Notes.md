# React.js Core Concepts & Practical Guide

---

## What is React & Why Use It?

React is a popular JavaScript library used to build interactive websites called **Single Page Applications (SPAs)**. In a traditional website, clicking a link reloads the whole page. In React, only the part of the page that changes gets updated, making websites feel much faster.

### Core Ideas

* **Components:** Small, reusable building blocks (like a Header, Button, or User Profile) that make up your application.
* **Declarative UI:** You tell React *what* the screen should look like based on your data, and React automatically updates the view when that data changes.
* **One-Way Data Flow:** Data travels down from parent components to child components, keeping everything predictable.

---

## Project Setup: Vite vs. Create React App

To build a React app, developers used to use `create-react-app` (CRA), but today **Vite** is the preferred tool.

* **Create React App:** Older, slower to start up, and builds the entire app before running.
* **Vite:** Modern, lightning-fast startup, and updates instantly while you edit code.

```bash
# Create a new app using Vite
npm create vite@latest my-app -- --template react
cd my-app
npm install
npm run dev

```

---

## Understanding JSX & Execution Flow

React uses **JSX** (JavaScript XML), which allows you to write HTML-like markup inside JavaScript files.

Browsers don't understand JSX natively, so compilers transform it into plain JavaScript calls:

```jsx
// What you write:
const element = <h1 className="title">Hello World</h1>;

// What React executes under the hood:
const element = React.createElement('h1', { className: 'title' }, 'Hello World');

```

---

## State Management with `useState`

In plain JavaScript, updating a variable doesn't automatically change what appears on the screen. In React, **State** is a component's memory. When state updates, React re-renders the component to show the new data.

```jsx
import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increase</button>
    </div>
  );
}

```

---

## How React Updates the Screen (Virtual DOM & Fiber)

React creates a lightweight copy of the real DOM in memory called the **Virtual DOM**.

1. When state changes, React builds a new Virtual DOM tree.
2. It compares the new tree with the previous one (**Diffing**).
3. It updates **only** the parts of the real website that actually changed (**Reconciliation**).

**React Fiber** is the internal engine that powers this process smoothly, ensuring fast user interactions even during heavy tasks.

---

## Component Props & Reusability

**Props** (short for properties) let you pass data from a parent component down to a child component, making your UI modular and reusable.

```jsx
// Reusable Child Component
function UserCard({ name, role = "Member" }) {
  return (
    <div>
      <h3>{name}</h3>
      <p>Role: {role}</p>
    </div>
  );
}

// Parent Usage
function App() {
  return <UserCard name="Alex" role="Admin" />;
}

```

---

## Core Hooks Explained (`useEffect`, `useCallback`, `useRef`)

Hooks are built-in React functions that let you tap into core framework features:

* **`useEffect`:** Handles side effects outside React, like fetching data or setting timers when a component loads or updates.
* **`useCallback`:** Saves a function in memory so it isn't recreated on every render, helping optimize performance.
* **`useRef`:** Directly grabs DOM elements or stores values that don't trigger a re-render when changed.

```jsx
import { useState, useEffect, useRef } from 'react';

function InputFocus() {
  const inputRef = useRef(null);

  useEffect(() => {
    // Focuses the input box automatically on page load
    inputRef.current.focus();
  }, []);

  return <input ref={inputRef} placeholder="Type here..." />;
}

```

---

## Custom Hooks

A **Custom Hook** is simply a reusable JavaScript function that uses other React hooks inside it. It helps keep your component logic clean and DRY (Don't Repeat Yourself). Custom hook names must start with `use`.

```javascript
// Simple custom hook for fetching data
import { useState, useEffect } from 'react';

function useFetch(url) {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch(url)
      .then((res) => res.json())
      .then((data) => setData(data));
  }, [url]);

  return data;
}

```

---

## Page Navigation with React Router

Because React apps are single-page applications, clicking links shouldn't reload the browser. **React Router** handles page transitions smoothly on the client side.

* **`<Link>`:** Replaces regular HTML `<a>` tags to prevent page reloads.
* **`<Outlet>`:** Acts as a placeholder where nested route components are rendered inside a common layout.

```jsx
import { Link, Outlet } from 'react-router-dom';

function Layout() {
  return (
    <div>
      <nav>
        <Link to="/">Home</Link> | <Link to="/about">About</Link>
      </nav>
      {/* Dynamic page content renders here */}
      <Outlet />
    </div>
  );
}

```

---

## Sharing Data with Context API

Passing props down through many levels of child components is called **prop drilling** and can get messy. The **Context API** acts as a global storage space, allowing any component to access data directly without passing it manually through intermediate layers.

1. **Create Context:** Define the shared space using `createContext()`.
2. **Provider:** Wrap components in a `.Provider` to broadcast data down the tree.
3. **Consume:** Access the shared value in any child using the `useContext` hook.

---

## Global State with Redux Toolkit (RTK)

While Context is great for simpler setups, **Redux Toolkit** is designed to handle complex state management across large application teams.

### Key Concepts

* **Store:** The single central location where all app state lives.
* **Slice:** A piece of the store containing related state and functions to update it.
* **Dispatch:** Sending an action to tell Redux to update the store.
* **Selector:** Reading data out of the store into a component.

```javascript
// Example Redux Slice definition
import { createSlice } from '@reduxjs/toolkit';

export const counterSlice = createSlice({
  name: 'counter',
  initialState: { value: 0 },
  reducers: {
    increment: (state) => { state.value += 1; },
  },
});

export const { increment } = counterSlice.actions;
export default counterSlice.reducer;

```