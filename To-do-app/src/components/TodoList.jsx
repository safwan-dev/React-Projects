import React from 'react'
import TodoItems from './TodoItems'

function TodoList({todos, setTodos, editId, setEditId,
  editText, setEditText}) {
  return (
    <div>
        <ul>
            {todos.map((todo) => (
            <TodoItems todo={todo} key={todo.id} setTodos={setTodos}
            editId={editId} setEditId={setEditId} editText={editText}
            setEditText={setEditText} />
        ))}
        </ul>
    </div>
  )
}

export default TodoList