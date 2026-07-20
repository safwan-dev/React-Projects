import { useState } from 'react'
import {Header, TodoForm, TodoList, TodoItems} from './components'
import './App.css'

function App() {
  const [todos, setTodos] = useState([])
  const [input, setInput] = useState("")

  return (
    <div>
      <Header />
      <TodoForm setTodos={setTodos} setInput={setInput} input={input}/>
      <TodoList todos={todos} setTodos={setTodos}/>
    </div>
  )
}

export default App
