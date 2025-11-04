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