import { useReducer, useEffect, useCallback } from 'react'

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

export const useTodos = () => {
  const [todos, dispatch] = useReducer(todoReducer, [])

  useEffect(() => {
    const savedTodos = localStorage.getItem('todos')
    if (savedTodos) {
      dispatch({ type: 'SET_TODOS', payload: JSON.parse(savedTodos) })
    }
  }, [])

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos))
  }, [todos])

  const addTodo = useCallback((text) => {
    if (text.trim()) {
      const newTodo = {
        id: Date.now(),
        text: text.trim(),
        completed: false,
        createdAt: new Date().toISOString()
      }
      dispatch({ type: 'ADD_TODO', payload: newTodo })
    }
  }, [])

  const toggleTodo = useCallback((id) => {
    dispatch({ type: 'TOGGLE_TODO', payload: id })
  }, [])

  const deleteTodo = useCallback((id) => {
    dispatch({ type: 'DELETE_TODO', payload: id })
  }, [])

  return {
    todos,
    addTodo,
    toggleTodo,
    deleteTodo
  }
}