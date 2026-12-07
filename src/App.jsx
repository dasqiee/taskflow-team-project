import { useState } from 'react'
import { TaskStatus, TaskFilter } from './TaskControls'
import './App.css'

function App() {
  const [tasks, setTasks] = useState([])
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [editingId, setEditingId] = useState(null)
  const [filter, setFilter] = useState('All')

  function handleSubmit(event) {
    event.preventDefault()

    if (!title.trim()) return

    if (editingId !== null) {
      setTasks((previous) =>
          previous.map((task) =>
              task.id === editingId
                  ? { ...task, title: title.trim(), description: description.trim() }
                  : task
          )
      )
    } else {
      const newTask = {
        id: crypto.randomUUID(),
        title: title.trim(),
        description: description.trim(),
        status: 'To Do',
      }

      setTasks((previous) => [...previous, newTask])
    }

    resetForm()
  }

  function resetForm() {
    setTitle('')
    setDescription('')
    setEditingId(null)
  }

  function editTask(task) {
    setTitle(task.title)
    setDescription(task.description)
    setEditingId(task.id)
  }

  function deleteTask(id) {
    setTasks((previous) =>
        previous.filter((task) => task.id !== id)
    )

    if (editingId === id) {
      resetForm()
    }
  }

  function changeStatus(id, status) {
    setTasks((previous) =>
        previous.map((task) =>
            task.id === id ? { ...task, status } : task
        )
    )
  }

  const filteredTasks = tasks.filter(
      (task) => filter === 'All' || task.status === filter
  )

  return (
      <main className="app">
        <header className="app-header">
          <h1>TaskFlow</h1>
          <p>Organize your tasks and track your progress.</p>
        </header>

        <section className="task-form-section">
          <h2>{editingId !== null ? 'Edit task' : 'Create task'}</h2>

          <form className="task-form" onSubmit={handleSubmit}>
            <label htmlFor="title">Task title</label>

            <input
                id="title"
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                placeholder="Enter task title"
                required
            />

            <label htmlFor="description">Description</label>

            <textarea
                id="description"
                value={description}
                onChange={(event) => setDescription(event.target.value)}
                placeholder="Enter task description"
            />

            <div className="form-actions">
              <button type="submit" className="primary-button">
                {editingId !== null ? 'Save changes' : 'Add task'}
              </button>

              {editingId !== null && (
                  <button type="button" onClick={resetForm}>
                    Cancel
                  </button>
              )}
            </div>
          </form>
        </section>

        <section className="tasks-section">
          <h2>My tasks ({filteredTasks.length})</h2>

          <TaskFilter
              filter={filter}
              onChange={setFilter}
          />

          {filteredTasks.length === 0 && (
              <p className="empty-message">
                No tasks found.
              </p>
          )}

          <div className="task-list">
            {filteredTasks.map((task) => (
                <article className="task-card" key={task.id}>
                  <h3>{task.title}</h3>
                  <p>{task.description}</p>

                  <TaskStatus
                      status={task.status}
                      onChange={(status) => changeStatus(task.id, status)}
                  />

                  <div className="task-actions">
                    <button
                        type="button"
                        onClick={() => editTask(task)}
                    >
                      Edit
                    </button>

                    <button
                        type="button"
                        className="delete-button"
                        onClick={() => deleteTask(task.id)}
                    >
                      Delete
                    </button>
                  </div>
                </article>
            ))}
          </div>
        </section>
      </main>
  )
}

export default App