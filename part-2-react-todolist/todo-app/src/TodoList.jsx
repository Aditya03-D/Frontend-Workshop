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