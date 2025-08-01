import React from 'react'

const HooksInfo = () => {
  return (
    <div className="hooks-info">
      <h2>使用されているReact Hooks</h2>
      <ul>
        <li><strong>useState:</strong> inputValueとfilterの状態管理</li>
        <li><strong>useEffect:</strong> ローカルストレージへの自動保存・読み込み</li>
        <li><strong>useContext:</strong> テーマ（ダーク/ライトモード）の切り替え</li>
        <li><strong>useReducer:</strong> Todoリストの複雑な状態管理（追加・削除・切替）</li>
        <li><strong>useMemo:</strong> フィルタリングされたTodoと統計情報の最適化</li>
        <li><strong>useCallback:</strong> Todo操作関数の最適化（再レンダリング防止）</li>
        <li><strong>React.memo:</strong> コンポーネントの再レンダリング最適化</li>
      </ul>
    </div>
  )
}

export default HooksInfo