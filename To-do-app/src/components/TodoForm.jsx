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
    <div className='flex justify-center'>
        <form className="flex gap-3 mb-6 w-full max-w-lg" 
        onSubmit={handleSubmit}>
            <input className='flex-1 border border-gray-300 
            rounded-b-lg px-4 py-2 outline-none focus:ring-2 
            focus:ring-blue-500 focus:border-blue-500 
            transition'
            type="text" 
            placeholder='Add a new Task...' 
            value={input}
            onChange={(e) => setInput(e.target.value)}/>
            <button className='bg-blue-600 text-white px-5 py-1 rounded-lg
            hover:bg-blue-700 transition font-medium cursor-pointer'
            type='submit'>Add</button>
        </form>
    </div>
  )
}

export default TodoForm