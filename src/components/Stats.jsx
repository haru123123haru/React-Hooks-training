import React, { memo } from 'react'

const Stats = memo(({ stats }) => {
  return (
    <div className="stats">
      <h3>統計情報</h3>
      <p>合計: {stats.total} | 完了: {stats.completed} | 未完了: {stats.active}</p>
      {stats.total > 0 && (
        <p>完了率: {Math.round((stats.completed / stats.total) * 100)}%</p>
      )}
    </div>
  )
})

Stats.displayName = 'Stats'

export default Stats