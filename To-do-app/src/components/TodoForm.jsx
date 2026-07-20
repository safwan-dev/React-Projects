import React from 'react'

function TodoForm({setTodos, setInput, input}) {
    const handleSubmit = (e) => {
        e.preventDefault()
        if (input.trim() === "") return;
        const newTodo = {
            id: Date.now(),
            text: input,
            completed: false
        }
        setTodos((prev) => {
        return [newTodo, ...prev]})
        setInput("")
    }

  return (
    <div>
        <form onSubmit={handleSubmit}>
            <input type="text" 
            placeholder='Add a new Task...' 
            value={input}
            onChange={(e) => setInput(e.target.value)}/>
            <button type='submit'>Add</button>
        </form>
    </div>
  )
}

export default TodoForm