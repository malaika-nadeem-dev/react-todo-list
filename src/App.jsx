import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [task, setTask] = useState('')
  const [tasks, setTasks] = useState(() => {
  const savedTasks = localStorage.getItem('tasks')

  return savedTasks ? JSON.parse(savedTasks) : []
})
  const [editingIndex, setEditingIndex] = useState(null)
  const [editText, setEditText] = useState('')
  const [filter, setFilter] = useState('all')
    useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks))
  }, [tasks])

  const addTask = () => {
    if (task.trim() === '') {
      return
    }

    const newTask = {
      text: task,
      completed: false
    }

    setTasks([...tasks, newTask])
    setTask('')
  }

  const deleteTask = (indexToDelete) => {
    const updatedTasks = tasks.filter(
      (_, index) => index !== indexToDelete
    )

    setTasks(updatedTasks)
  }

  const toggleComplete = (indexToToggle) => {
    const updatedTasks = tasks.map((item, index) => {
      if (index === indexToToggle) {
        return {
          ...item,
          completed: !item.completed
        }
      }

      return item
    })

    setTasks(updatedTasks)
  }

  const startEditing = (index) => {
    setEditingIndex(index)
    setEditText(tasks[index].text)
  }

  const saveEdit = (index) => {
    if (editText.trim() === '') {
      return
    }

    const updatedTasks = tasks.map((item, i) => {
      if (i === index) {
        return {
          ...item,
          text: editText
        }
      }

      return item
    })

    setTasks(updatedTasks)
    setEditingIndex(null)
    setEditText('')
  }

  const filteredTasks = tasks.filter((item) => {
    if (filter === 'completed') {
      return item.completed
    }

    if (filter === 'pending') {
      return !item.completed
    }

    return true
  })

  return (
    <div className="todo-container">

      <h1>My To-Do List</h1>

      <p>Manage your daily tasks</p>
      <p className="task-count">
       {tasks.length} {tasks.length === 1 ? 'task' : 'tasks'}
      </p>

      <div className="input-section">

        <input
         type="text"
         placeholder="Enter a task"
         value={task}
         onChange={(e) => setTask(e.target.value)}
         onKeyDown={(e) => {
           if (e.key === 'Enter') {
            addTask()
            }
         }}
/>

        <button onClick={addTask}>
          Add Task
        </button>

      </div>

      {/* Filters */}

      <div className="filter-buttons">

        <button
          className={filter === 'all' ? 'active-filter' : ''}
          onClick={() => setFilter('all')}
        >
          All
        </button>

        <button
          className={filter === 'pending' ? 'active-filter' : ''}
          onClick={() => setFilter('pending')}
        >
          Pending
        </button>

        <button
          className={filter === 'completed' ? 'active-filter' : ''}
          onClick={() => setFilter('completed')}
        >
          Completed
        </button>

      </div>

      <ul className="task-list">

        {filteredTasks.map((item) => {

          const originalIndex = tasks.indexOf(item)

          return (
            <li
              className="task-item"
              key={originalIndex}
            >

              {editingIndex === originalIndex ? (

                <>
                  <input
                    type="text"
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                  />

                  <button
                    onClick={() => saveEdit(originalIndex)}
                  >
                    Save
                  </button>
                </>

              ) : (

                <>

                  <span
                    className="task-text"
                    onClick={() => toggleComplete(originalIndex)}
                    style={{
                      textDecoration: item.completed
                        ? 'line-through'
                        : 'none'
                    }}
                  >
                    {item.text}
                  </span>

                  <div>

                    <button
                      className="edit-button"
                      onClick={() =>
                        startEditing(originalIndex)
                      }
                    >
                      Edit
                    </button>

                    <button
                      className="delete-button"
                      onClick={() =>
                        deleteTask(originalIndex)
                      }
                    >
                      Delete
                    </button>

                  </div>

                </>

              )}

            </li>
          )
        })}

      </ul>

    </div>
  )
}

export default App