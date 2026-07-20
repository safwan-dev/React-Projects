import React from 'react'

function TodoItems({todo, setTodos}) {
        const deleteTodo = () => {
        setTodos((prev) =>
        prev.filter((item) => item.id !== todo.id)
        )
    }

    const toggleComplete = () => {

    setTodos((prev) =>
        prev.map((item) =>
            item.id === todo.id
            ? {
                ...item,
              completed: !item.completed
            }
            : item
        )
    )

}

  return (
    <div>
        <li>
            <span
                style={{
                textDecoration: todo.completed 
                ? "line-through" 
                : "none"
                }}
            >
                {todo.text}
            </span>
            <input
                type="checkbox"
                checked={todo.completed}
                onChange={toggleComplete}
            />
            <button onClick={deleteTodo}>
                Delete
            </button>
            {/* <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => toggleComplete(todo.id)}
                />
            <button onClick={() => deleteTodo(todo.id)}>delete</button> */}
        </li>
    </div>
  )
}

export default TodoItems