import React from 'react'
import { useTheme } from '../contexts/ThemeContext'

const ThemeToggle = () => {
  const { isDarkMode, toggleTheme } = useTheme()

  return (
    <button className="theme-toggle" onClick={toggleTheme}>
      {isDarkMode ? '🌞 ライトモード' : '🌙 ダークモード'}
    </button>
  )
}

export default ThemeToggle