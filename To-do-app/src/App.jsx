import { useState } from 'react'
import {Header, TodoForm, TodoList, TodoItems} from './components'
import './App.css'

function App() {
  const [todos, setTodos] = useState([])
  const [input, setInput] = useState("")
  const [editId, setEditId] = useState(null)
  const [editText, setEditText] = useState("")

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center">
      <div className="bg-white w-full max-w-xl rounded-xl shadow-lg p-6">
        <Header />
        <TodoForm setTodos={setTodos} setInput={setInput} input={input}/>
        <TodoList todos={todos} setTodos={setTodos}editId={editId} 
        setEditId={setEditId} editText={editText} setEditText={setEditText}/>
      </div>
    </div>
  )
}

export default App
