import { useState, useEffect } from 'react'
import './App.css'
import {Link, Outlet} from 'react-router-dom'

const MOCK_TODOS = [
  { id: 1, text: "Learn React", isCompleted: false },
  { id: 2, text: "Build a static site", isCompleted: true },
  { id: 3, text: "Make it interactive", isCompleted: false }
];

function App() {

  const appTitle = "My To-Do List";

  const [todos, setTodos] = useState(() => {
    // This function now runs to get the initial state
    const savedTodos = localStorage.getItem('todos');
    if (savedTodos) {
      return JSON.parse(savedTodos);
    } else {
      return []; // Start with an empty list
    }
  });
  const [newTaskText, setNewTaskText] = useState('')

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]); // The [todos] dependency array

  function addTask(e) {
    e.preventDefault(); // Stop page refresh
    if (!newTaskText) return; // Don't add empty tasks

    const newTodo = {
      id: Date.now(), // Simple unique ID
      text: newTaskText,
      isCompleted: false
    };

    // Use the spread operator '...' to create a new array
    setTodos([...todos, newTodo]);
    setNewTaskText(''); // Clear the input
  }

  function toggleTodo(id) {
    setTodos(
      todos.map(todo => {
        if (todo.id === id) {
          // Return a *new* object
          return { ...todo, isCompleted: !todo.isCompleted };
        }
        return todo;
      })
    );
  }

  return (
    <div>
      <h1>{appTitle}</h1>
      
      <form onSubmit={addTask}>
        <input
          type="text"
          placeholder="Add a new task..."
          value={newTaskText}
          onChange={(e) => setNewTaskText(e.target.value)}
        />
        <button>Add</button>
      </form>

      <nav>
        <Link to="/">All</Link> | 
        <Link to="/active">Active</Link> | 
        <Link to="/completed">Completed</Link>
      </nav>

      <hr />
      
      <Outlet context={{ todos, toggleTodo }} />
    </div>
  )
}

export default App
