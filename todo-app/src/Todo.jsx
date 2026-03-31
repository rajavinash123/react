import { useState } from 'react'

const Todo = () => {

  // state for input field
  const [newTodo, setNewTodo] = useState('')

  // state for storing all todos (array)
  const [Todos, setTodos] = useState([])

  // form submit handler
  const handleSubmit = (e) => {
    e.preventDefault() // page reload stop karta hai

    // agar input empty nahi hai
    if (newTodo) {
      // new todo add karo array me
      setTodos([...Todos, { text: newTodo, completed: false }])

      // input clear karo
      setNewTodo('')
    }
  }

  // delete function
  const handlerDelete = (index) => {
    // copy array
    const newTodos = [...Todos]

    // specific index remove karo
    newTodos.splice(index, 1)

    // updated array set karo
    setTodos(newTodos)
  }

  return (
    <div>
      <h1>Todo App</h1>

      {/* form submit */}
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter the task"
          value={newTodo} // input value bind
          onChange={(e) => setNewTodo(e.target.value)} // input update
        />
        <button type="submit">Add Task</button>
      </form>

      <ul>
        {/* loop through todos */}
        {Todos.map((Todo, index) => (
          <li key={index}>
            
            {/* text display */}
            <span
              style={{
                textDecoration: Todo.completed ? 'line-through' : 'none'
              }}
            >
              {Todo.text}
            </span>

            {/* delete button */}
            <button onClick={() => handlerDelete(index)}>
              Delete
            </button>

          </li>
        ))}
      </ul>
    </div>
  )
}

export default Todo