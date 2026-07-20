# React Todo App

A simple and interactive Todo Application built using **React.js**.  
This project demonstrates the use of React components, props, and hooks like `useState` for managing application state.

## Features

- ✅ Add new todos
- ✅ Display todos dynamically
- ✅ Delete todos
- ✅ Mark todos as completed
- ✅ Component-based architecture
- ⏳ Edit todos (coming soon)
- ⏳ Filter todos (coming soon)
- ⏳ Local storage support (coming soon)

## Technologies Used

- React.js
- JavaScript (ES6+)
- HTML
- CSS
- Vite

## Project Structure


src
│
├── components
│ ├── Header.jsx
│ ├── TodoForm.jsx
│ ├── TodoList.jsx
│ ├── TodoItems.jsx
│ └── index.js
│
├── App.jsx
├── App.css
└── main.jsx


## How It Works

### Adding a Todo

- User enters a task in the input field.
- Clicking the Add button creates a new todo object.
- The todo is stored inside React state using `useState`.

Example todo object:

```javascript
{
  id: 123456,
  text: "Learn React",
  completed: false
}
Displaying Todos

The TodoList component receives todos through props and renders each todo dynamically using JavaScript map().

Deleting Todos

Each todo has a Delete button.
When clicked, the selected todo is removed from the todos state.

Completing Todos

Each todo contains a checkbox.

When checked:

The completed value changes to true.
The todo text gets a line-through style.
Installation and Setup

Clone the repository:

git clone <repository-url>

Go to the project folder:

cd todo-app

Install dependencies:

npm install

Run the development server:

npm run dev

Open the application in your browser:

http://localhost:5173
React Concepts Used
Components

The application is divided into reusable components:

Header → Displays application title
TodoForm → Handles adding new tasks
TodoList → Displays the list of todos
TodoItems → Displays individual todo items
Hooks
useState

Used for managing:

Todo list state
Input field state

Example:

const [todos, setTodos] = useState([])
Future Improvements
Edit todo functionality
Filter todos:
All
Active
Completed
Save todos using Local Storage
Add animations
Improve UI design
Add dark mode
Author