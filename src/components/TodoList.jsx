import { useState } from 'react'

const filters = ['all', 'active', 'done']

function TodoList() {
  const [todos, setTodos] = useState([
    { id: 1, text: 'Learn React hooks', done: true },
    { id: 2, text: 'Build a todo list', done: false },
  ])
  const [text, setText] = useState('')
  const [filter, setFilter] = useState('all')

  function addTodo(event) {
    event.preventDefault()
    const trimmed = text.trim()
    if (!trimmed) return
    setTodos((prev) => [
      ...prev,
      { id: Date.now(), text: trimmed, done: false },
    ])
    setText('')
  }

  function toggleTodo(id) {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, done: !todo.done } : todo,
      ),
    )
  }

  function removeTodo(id) {
    setTodos((prev) => prev.filter((todo) => todo.id !== id))
  }

  const visible = todos.filter((todo) => {
    if (filter === 'active') return !todo.done
    if (filter === 'done') return todo.done
    return true
  })

  const remaining = todos.filter((todo) => !todo.done).length

  return (
    <section className="card">
      <h2>Todo List</h2>
      <p className="hint">Arrays, filtering and immutable updates</p>

      <form className="todo-form" onSubmit={addTodo}>
        <input
          type="text"
          placeholder="Add a task..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button type="submit" className="btn">
          Add
        </button>
      </form>

      <div className="row filters">
        {filters.map((name) => (
          <button
            key={name}
            type="button"
            className={`btn secondary${filter === name ? ' active' : ''}`}
            onClick={() => setFilter(name)}
          >
            {name}
          </button>
        ))}
      </div>

      <ul className="todo-list">
        {visible.length === 0 && <li className="empty">Nothing here yet</li>}
        {visible.map((todo) => (
          <li key={todo.id} className={todo.done ? 'done' : ''}>
            <label>
              <input
                type="checkbox"
                checked={todo.done}
                onChange={() => toggleTodo(todo.id)}
              />
              <span>{todo.text}</span>
            </label>
            <button
              type="button"
              className="remove"
              aria-label={`Delete ${todo.text}`}
              onClick={() => removeTodo(todo.id)}
            >
              &times;
            </button>
          </li>
        ))}
      </ul>

      <p className="hint">{remaining} task(s) remaining</p>
    </section>
  )
}

export default TodoList
