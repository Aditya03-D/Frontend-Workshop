import React from 'react'
import ReactDOM from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'

import TodoList from './TodoList.jsx'
import './index.css'
import App from './App.jsx'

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
