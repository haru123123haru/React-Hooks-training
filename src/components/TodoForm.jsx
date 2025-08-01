import React, { memo } from 'react'

const TodoForm = memo(({ inputValue, setInputValue, onAddTodo }) => {
  const handleSubmit = (e) => {
    e.preventDefault()
    onAddTodo(inputValue)
  }

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <input
        type="text"
        className="todo-input"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        placeholder="新しいTodoを入力..."
      />
      <button 
        type="submit" 
        className="add-button"
        disabled={!inputValue.trim()}
      >
        追加
      </button>
    </form>
  )
})

TodoForm.displayName = 'TodoForm'

export default TodoForm