# Step-by-Step Workshop Guide

Use this guide if you get stuck on a task or want a detailed walkthrough.

---

###  Guide: Task 1 (The Static Mockup)

1.  In `src/App.jsx`, add a form and a hard-coded list below your `<h1>`.
    ```jsx
    // src/App.jsx
    export default function App() {
      const appTitle = "My To-Do List";
      return (
        <div>
          <h1>{appTitle}</h1>
          
          <form>
            <input type="text" placeholder="Add a new task..." />
            <button>Add</button>
          </form>

          <h2>Tasks:</h2>
          <ul>
            <li>Learn React</li>
            <li className="completed">Build a static site</li>
            <li>Make it interactive</li>
          </ul>
        </div>
      )
    }
    ```
2.  In `src/index.css`, add the `.completed` style.
    ```css
    /* src/index.css */
    .completed {
      text-decoration: line-through;
      opacity: 0.5;
    }
    ```

---

###  Guide: Task 2 (Component-ize!)

1.  In `src/App.jsx`, create the `MOCK_TODOS` array.
    ```jsx
    // src/App.jsx
    import TodoItem from './TodoItem'; // We'll add this soon

    const MOCK_TODOS = [
      { id: 1, text: "Learn React", isCompleted: false },
      { id: 2, text: "Build a static site", isCompleted: true },
      { id: 3, text: "Make it interactive", isCompleted: false }
    ];

    export default function App() {
      // ...
    }
    ```
2.  Create a new file: `src/TodoItem.jsx`.
    ```jsx
    // src/TodoItem.jsx
    export default function TodoItem({ text, isCompleted }) {
      // Use a ternary operator to set the class
      return (
        <li className={isCompleted ? 'completed' : ''}>
          {text}
        </li>
      );
    }
    ```
3.  In `src/App.jsx`, import `TodoItem` and replace your hard-coded `<ul>` with a `.map()`.
    ```jsx
    // Inside your App component's return
    <ul>
      {MOCK_TODOS.map(todo => (
        <TodoItem
          key={todo.id}
          text={todo.text}
          isCompleted={todo.isCompleted}
        />
      ))}
    </ul>
    ```

---

###  Guide: Task 3 (Add State)

1.  In `src/App.jsx`, import `useState` and set up your state.
    ```jsx
    // src/App.jsx
    import { useState } from 'react'; // Import
    import TodoItem from './TodoItem';

    // (MOCK_TODOS array is still here)

    export default function App() {
      const [todos, setTodos] = useState(MOCK_TODOS);
      const [newTaskText, setNewTaskText] = useState('');
      // ...
    }
    ```
2.  "Control" your `<input>`:
    ```jsx
    <input
      type="text"
      placeholder="Add a new task..."
      value={newTaskText}
      onChange={(e) => setNewTaskText(e.target.value)}
    />
    ```
3.  Create the `addTask` function and attach it to the form.
    ```jsx
    // Inside the App component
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

    // In your JSX
    <form onSubmit={addTask}>
    ```
4.  Create the `toggleTodo` function.
    ```jsx
    // Inside the App component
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
    ```
5.  Pass the functions and props to `<TodoItem />`.
    ```jsx
    // In your App.jsx's .map()
    <TodoItem
      key={todo.id}
      id={todo.id} // Pass the id
      text={todo.text}
      isCompleted={todo.isCompleted}
      onToggle={toggleTodo} // Pass the function
    />
    ```
6.  Update `src/TodoItem.jsx` to be clickable.
    ```jsx
    // src/TodoItem.jsx
    export default function TodoItem({ id, text, isCompleted, onToggle }) {
      return (
        <li
          className={isCompleted ? 'completed' : ''}
          onClick={() => onToggle(id)} // Call the function on click
        >
          {text}
        </li>
      );
    }
    ```

7.  Make sure you now are mapping the state todos instead of the original hardcoded MOCK_TODOS.
    ```jsx
    <ul>
        {todos.map(todo => (
          <TodoItem
            /* ... */
          />
        ))}
      </ul>
    ```
---

###  Guide: Task 4 (Add Routing)

1.  In your terminal, stop the server (`Ctrl+C`) and run:
    ```bash
    npm install react-router-dom
    ```
    Then restart the server (`npm run dev`).

2.  Update `src/main.jsx` to configure the routes.
    ```jsx
    // src/main.jsx
    import React from 'react'
    import ReactDOM from 'react-dom/client'
    import { createBrowserRouter, RouterProvider } from 'react-router-dom'
    
    import App from './App.jsx'
    import TodoList from './TodoList.jsx' // We will create this
    import './index.css'

    const router = createBrowserRouter([
      {
        path: '/',
        element: <App />, // App is the main layout
        children: [ // These render inside the <Outlet>
          { path: '/', element: <TodoList /> },
          { path: '/active', element: <TodoList /> },
          { path: '/completed', element: <TodoList /> }
        ]
      }
    ]);

    ReactDOM.createRoot(document.getElementById('root')).render(
      <React.StrictMode>
        <RouterProvider router={router} />
      </React.StrictMode>,
    )
    ```
3.  Update `src/App.jsx`. We are moving the list logic out.
    * Import `Link` and `Outlet`.
    * Keep all your state and functions (`todos`, `setTodos`, `addTask`, etc.).
    * Add the `<nav>` and `<Outlet />` with `context`.
    * **Delete** the `<ul>` and its `.map()` logic from this file.
    ```jsx
    // src/App.jsx
    import { useState } from 'react';
    import { Link, Outlet } from 'react-router-dom'; // Import
    // We don't import TodoItem here anymore

    // (MOCK_TODOS is gone, we'll load from localStorage)
    
    export default function App() {
      // (All your state and functions remain here)
      // const [todos, setTodos] = ...
      // const [newTaskText, setNewTaskText] = ...
      // function addTask(e) { ... }
      // function toggleTodo(id) { ... }
      
      return (
        <div>
          <h1>My To-Do List</h1>
          
          <form onSubmit={addTask}>
            {/* ...form inputs... */}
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
    ```
4.  Create `src/TodoList.jsx` to render the filtered list.
    ```jsx
    // src/TodoList.jsx
    import { useLocation, useOutletContext } from 'react-router-dom';
    import TodoItem from './TodoItem';

    export default function TodoList() {
      const { todos, toggleTodo } = useOutletContext();
      const location = useLocation();

      const filteredTodos = todos.filter(todo => {
        if (location.pathname === '/active') {
          return !todo.isCompleted;
        }
        if (location.pathname === '/completed') {
          return todo.isCompleted;
        }
        return true; // Default is "/" (All)
      });

      return (
        <ul>
          {filteredTodos.map(todo => (
            <TodoItem
              key={todo.id}
              id={todo.id}
              text={todo.text}
              isCompleted={todo.isCompleted}
              onToggle={toggleTodo}
            />
          ))}
        </ul>
      );
    }
    ```

---

###  Guide: Task 5 (Add Side Effects)

1.  In `src/App.jsx`, import `useEffect`.
2.  Modify the `todos` `useState` call to use a "lazy initializer" function. This runs *only once* on load.
    ```jsx
    // src/App.jsx
    import { useState, useEffect } from 'react'; // Add useEffect
    // ...

    export default function App() {
      const [todos, setTodos] = useState(() => {
        // This function now runs to get the initial state
        const savedTodos = localStorage.getItem('todos');
        if (savedTodos) {
          return JSON.parse(savedTodos);
        } else {
          return []; // Start with an empty list
        }
      });
      // ... rest of state ...
    ```
3.  Add the `useEffect` hook to *save* to `localStorage` *whenever `todos` changes*.
    ```jsx
    // src/App.jsx

    export default function App() {
      // ... all your state ...

      // This hook runs after every render where 'todos' has changed
      useEffect(() => {
        localStorage.setItem('todos', JSON.stringify(todos));
      }, [todos]); // The [todos] dependency array

      // ... all your functions ...
      
      // ... your return JSX ...
    }
    ```
    Now, add and complete todos, then refresh your browser. They should still be there!

---

##  Congratulations!

You have now built a complete, multi-page, persistent React application.