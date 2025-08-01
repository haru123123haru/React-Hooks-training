import React, { useState, useEffect, useReducer, useMemo, useCallback } from 'react'
import { ThemeProvider } from './contexts/ThemeContext'
import TodoList from './components/TodoList'
import TodoForm from './components/TodoForm'
import Stats from './components/Stats'
import ThemeToggle from './components/ThemeToggle'
import FilterButtons from './components/FilterButtons'
import HooksInfo from './components/HooksInfo'

const todoReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_TODO':
      return [...state, action.payload]
    case 'TOGGLE_TODO':
      return state.map(todo =>
        todo.id === action.payload ? { ...todo, completed: !todo.completed } : todo
      )
    case 'DELETE_TODO':
      return state.filter(todo => todo.id !== action.payload)
    case 'SET_TODOS':
      return action.payload
    default:
      return state
  }
}

function App() {
  const [todos, dispatch] = useReducer(todoReducer, [])
  const [filter, setFilter] = useState('all')
  const [inputValue, setInputValue] = useState('')

  useEffect(() => {
    const savedTodos = localStorage.getItem('todos')
    if (savedTodos) {
      dispatch({ type: 'SET_TODOS', payload: JSON.parse(savedTodos) })
    }
  }, [])

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos))
  }, [todos])

  const handleAddTodo = useCallback((text) => {
    if (text.trim()) {
      const newTodo = {
        id: Date.now(),
        text: text.trim(),
        completed: false,
        createdAt: new Date().toISOString()
      }
      dispatch({ type: 'ADD_TODO', payload: newTodo })
      setInputValue('')
    }
  }, [])

  const handleToggleTodo = useCallback((id) => {
    dispatch({ type: 'TOGGLE_TODO', payload: id })
  }, [])

  const handleDeleteTodo = useCallback((id) => {
    dispatch({ type: 'DELETE_TODO', payload: id })
  }, [])

  const filteredTodos = useMemo(() => {
    switch (filter) {
      case 'active':
        return todos.filter(todo => !todo.completed)
      case 'completed':
        return todos.filter(todo => todo.completed)
      default:
        return todos
    }
  }, [todos, filter])

  const stats = useMemo(() => ({
    total: todos.length,
    completed: todos.filter(todo => todo.completed).length,
    active: todos.filter(todo => !todo.completed).length
  }), [todos])

  return (
    <ThemeProvider>
      <div className="container">
        <ThemeToggle />
        <div className="header">
          <h1>React Hooks 学習 Todoアプリ</h1>
          <p>useState, useEffect, useContext, useReducer, useMemo, useCallbackを学習</p>
        </div>
        
        <TodoForm 
          inputValue={inputValue}
          setInputValue={setInputValue}
          onAddTodo={handleAddTodo}
        />
        
        <FilterButtons filter={filter} setFilter={setFilter} />
        
        <TodoList 
          todos={filteredTodos}
          onToggleTodo={handleToggleTodo}
          onDeleteTodo={handleDeleteTodo}
        />
        
        <Stats stats={stats} />
        
        <HooksInfo />
      </div>
    </ThemeProvider>
  )
}

export default App