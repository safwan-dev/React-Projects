# 📝 React Todo App

A simple and interactive Todo Application built using **React.js**.

This project demonstrates the implementation of React components, props, state management, and hooks by building a complete CRUD-based Todo application.

---

## 🚀 Features

### Todo Management

- Add new todos
- Display todos dynamically
- Delete todos
- Edit existing todos
- Mark todos as completed
- Toggle completed/uncompleted status

### Filtering

- View all todos
- View active todos
- View completed todos

---

## 🛠️ Technologies Used

- React.js
- JavaScript (ES6+)
- Vite
- HTML
- CSS

---

## 📂 Project Structure


src
│
├── components
│ │
│ ├── Header.jsx
│ ├── TodoForm.jsx
│ ├── TodoList.jsx
│ ├── TodoItems.jsx
│ └── index.js
│
├── App.jsx
├── App.css
└── main.jsx


---

## ⚛️ React Concepts Used

### Components

The application is divided into reusable components:

### Header
- Displays the application heading.

### TodoForm
- Handles user input.
- Creates new todos.
- Updates todo state.

### TodoList
- Receives todos through props.
- Displays the list of todos dynamically.

### TodoItems
- Handles individual todo operations:
  - Edit
  - Delete
  - Complete

---

## 🪝 Hooks Used

### useState

Used for managing application state:

- Todo list
- Input value
- Editing state
- Filtering state

Example:

```javascript
const [todos, setTodos] = useState([])
📌 Todo Data Structure

Each todo is stored as an object:

{
  id: 123456,
  text: "Learn React",
  completed: false
}
⚙️ Installation and Setup
Clone Repository
git clone <repository-url>
Navigate to Project Folder
cd todo-app
Install Dependencies
npm install
Run Development Server
npm run dev

Application will run on:

http://localhost:5173
🎯 Application Flow
User Input
    |
    ↓
TodoForm Component
    |
    ↓
Update State
    |
    ↓
TodoList Component
    |
    ↓
TodoItems Component
    |
    ↓
Edit / Delete / Complete Actions