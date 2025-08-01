import React, { memo } from 'react'

const FilterButtons = memo(({ filter, setFilter }) => {
  const filters = [
    { value: 'all', label: 'すべて' },
    { value: 'active', label: '未完了' },
    { value: 'completed', label: '完了済み' }
  ]

  return (
    <div className="filter-buttons">
      {filters.map(f => (
        <button
          key={f.value}
          className={`filter-button ${filter === f.value ? 'active' : ''}`}
          onClick={() => setFilter(f.value)}
        >
          {f.label}
        </button>
      ))}
    </div>
  )
})

FilterButtons.displayName = 'FilterButtons'

export default FilterButtons