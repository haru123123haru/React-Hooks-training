import React, { memo } from 'react'

const TodoItem = memo(({ todo, onToggle, onDelete }) => {
  return (
    <li className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <input
        type="checkbox"
        className="todo-checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
      />
      <span className="todo-text">{todo.text}</span>
      <button 
        className="delete-button"
        onClick={() => onDelete(todo.id)}
      >
        削除
      </button>
    </li>
  )
})

TodoItem.displayName = 'TodoItem'

export default TodoItem