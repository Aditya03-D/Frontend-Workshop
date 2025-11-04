import { useState } from 'react'
import './App.css'
import TodoItem from './TodoItem'; // We'll add this soon

const MOCK_TODOS = [
  { id: 1, text: "Learn React", isCompleted: false },
  { id: 2, text: "Build a static site", isCompleted: true },
  { id: 3, text: "Make it interactive", isCompleted: false }
];

function App() {

  const appTitle = "My To-Do List";

  const [todos, setTodos] = useState(MOCK_TODOS);
  const [newTaskText, setNewTaskText] = useState('')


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

      <h2>Tasks:</h2>
      <ul>
        {todos.map(todo => (
          <TodoItem
            key={todo.id}
            id={todo.id} // Pass the id
            text={todo.text}
            isCompleted={todo.isCompleted}
            onToggle={toggleTodo} // Pass the function
          />
        ))}
      </ul>
    </div>
  )
}

export default App
