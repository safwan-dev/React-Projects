import React from 'react'

function TodoItems({todo, setTodos, editId, setEditId, editText, setEditText}) {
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
    const handleEdit = () => {
        setEditId(todo.id);
        setEditText(todo.text);
        }
    
    const handleSave = () => {
        setTodos((prev) =>
            prev.map((item) =>
                item.id === editId
                ? { ...item, text: editText }
                : item
            )
        )

        setEditId(null)
        setEditText("")
    }



  return (
    <div>
        <li className='flex items-center justify-between bg-gray-50
        border border-gray-200 rounded-lg p-4 mb-3 hover:shadow-md 
        transition'>
            <div className='flex items-center gap-3 flex-1'>
                <input className='w-5 h-5 accent-blue-600 cursor-pointer'
                type="checkbox"
                checked={todo.completed}
                onChange={toggleComplete}
            />
            {editId === todo.id ? (
                <input className='flex-1 border rounded-lg px-3 py-1 outline-none
                focus:ring-2 focus:ring-blue-500'
                type="text"
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
                />
            ) : (
            <span className='text-gray-700 text-lg'
                style={{
                textDecoration: todo.completed ? "line-through" : "none",
                }}
              >
                {todo.text}
            </span>
            )}
            </div>
            <div className='flex gap-2'>
                 {editId === todo.id ? (
                <button className='bg-yellow-500 text-white px-3 py-1
                rounded-md hover:bg-yellow-600 transition'  
                onClick={handleSave}>Save</button>
                ) : (
                <button className='bg-yellow-500 text-white px-3 py-1
                rounded-md hover:bg-yellow-600 transition' 
                onClick={handleEdit}>Edit</button>
                )}
                <button className='bg-red-600 text-white px-3 py-1
                rounded-md hover:bg-red-700 transition'
                onClick={deleteTodo}>
                    Delete
                </button>
            </div>
           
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