import React from 'react'
import TodoItems from './TodoItems'

function TodoList({todos, setTodos}) {
  return (
    <div>
        <ul>
            {todos.map((todo) => (
            <TodoItems todo={todo} key={todo.id} setTodos={setTodos} />
        ))}
        </ul>
    </div>
  )
}

export default TodoList