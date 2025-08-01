# React Hooks 完全学習ガイド - Todoアプリで学ぶ実践的な使い方

## 📚 目次

1. [アプリケーション概要](#アプリケーション概要)
2. [useState - 基本的な状態管理](#usestate---基本的な状態管理)
3. [useEffect - 副作用の処理](#useeffect---副作用の処理)
4. [useContext - グローバルな状態管理](#usecontext---グローバルな状態管理)
5. [useReducer - 複雑な状態管理](#usereducer---複雑な状態管理)
6. [useMemo - 計算結果のメモ化](#usememo---計算結果のメモ化)
7. [useCallback - 関数のメモ化](#usecallback---関数のメモ化)
8. [カスタムHook - ロジックの再利用](#カスタムhook---ロジックの再利用)
9. [React.memo - コンポーネントの最適化](#reactmemo---コンポーネントの最適化)
10. [実践演習](#実践演習)

---

## 🎯 アプリケーション概要

このTodoアプリは、React Hooksを実践的に学ぶために設計されています。以下の機能を通じて、各Hookの使い方を習得できます：

### 主な機能
- ✅ Todoの追加・削除・完了状態の切り替え
- 🎨 ダークモード/ライトモードの切り替え
- 💾 ローカルストレージへの自動保存
- 🔍 フィルタリング機能（すべて/未完了/完了済み）
- 📊 統計情報の表示

### アプリ構造
```
src/
├── App.jsx              # メインコンポーネント
├── components/          # UIコンポーネント
│   ├── TodoForm.jsx    # Todo入力フォーム
│   ├── TodoList.jsx    # Todoリスト表示
│   ├── TodoItem.jsx    # 個別のTodoアイテム
│   ├── Stats.jsx       # 統計情報
│   ├── ThemeToggle.jsx # テーマ切り替えボタン
│   ├── FilterButtons.jsx # フィルターボタン
│   └── HooksInfo.jsx   # Hooks説明表示
├── contexts/           # Context定義
│   └── ThemeContext.jsx # テーマContext
└── hooks/              # カスタムHook
    └── useTodos.js     # Todo管理カスタムHook
```

---

## 🎣 useState - 基本的な状態管理

### 概要
`useState`は最も基本的なHookで、コンポーネントに状態を持たせることができます。

### 使用例1: 入力フィールドの管理（App.jsx）

```jsx
// App.jsx の一部
const [inputValue, setInputValue] = useState('')
const [filter, setFilter] = useState('all')
```

#### 解説
- `inputValue`: Todo入力フィールドの値を管理
- `filter`: 表示するTodoのフィルター状態（'all', 'active', 'completed'）を管理
- `useState('')`の引数は初期値を表す

### 使用例2: テーマ状態の管理（ThemeContext.jsx）

```jsx
// ThemeContext.jsx の一部
const [isDarkMode, setIsDarkMode] = useState(false)
```

### 💡 ポイント
- 状態の更新は**非同期**で行われる
- 前の状態に基づいて更新する場合は関数形式を使う：
  ```jsx
  setIsDarkMode(prev => !prev)  // 推奨
  setIsDarkMode(!isDarkMode)     // 非推奨
  ```

---

## ⚡ useEffect - 副作用の処理

### 概要
`useEffect`は、レンダリング後に副作用（API呼び出し、DOM操作、タイマー設定など）を実行するためのHookです。

### 使用例1: ローカルストレージからの初期データ読み込み（App.jsx）

```jsx
// 初回マウント時のみ実行
useEffect(() => {
  const savedTodos = localStorage.getItem('todos')
  if (savedTodos) {
    dispatch({ type: 'SET_TODOS', payload: JSON.parse(savedTodos) })
  }
}, [])  // 空の依存配列 = マウント時のみ実行
```

### 使用例2: Todosの変更を自動保存（App.jsx）

```jsx
// todosが変更されるたびに実行
useEffect(() => {
  localStorage.setItem('todos', JSON.stringify(todos))
}, [todos])  // todosが変更されたときのみ実行
```

### 使用例3: テーマの初期化とDOM操作（ThemeContext.jsx）

```jsx
useEffect(() => {
  const savedTheme = localStorage.getItem('theme')
  if (savedTheme === 'dark') {
    setIsDarkMode(true)
    document.body.classList.add('dark')  // DOM操作
  }
}, [])
```

### 💡 ポイント
- 第2引数の依存配列が重要：
  - `[]`: マウント時のみ実行
  - `[value]`: valueが変更されたときに実行
  - 省略: 毎回のレンダリング後に実行（通常は避ける）
- クリーンアップが必要な場合は関数を返す

---

## 🌍 useContext - グローバルな状態管理

### 概要
`useContext`は、プロップスドリリング（props の受け渡し地獄）を避けて、コンポーネントツリー全体で値を共有するためのHookです。

### 実装例: テーマ管理（ThemeContext.jsx）

```jsx
// 1. Contextの作成
const ThemeContext = createContext()

// 2. カスタムHookの作成（使いやすくするため）
export const useTheme = () => {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider')
  }
  return context
}

// 3. Providerコンポーネント
export const ThemeProvider = ({ children }) => {
  const [isDarkMode, setIsDarkMode] = useState(false)
  
  const toggleTheme = () => {
    setIsDarkMode(prev => {
      const newTheme = !prev
      localStorage.setItem('theme', newTheme ? 'dark' : 'light')
      if (newTheme) {
        document.body.classList.add('dark')
      } else {
        document.body.classList.remove('dark')
      }
      return newTheme
    })
  }

  return (
    <ThemeContext.Provider value={{ isDarkMode, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}
```

### 使用例: テーマの利用（ThemeToggle.jsx）

```jsx
const ThemeToggle = () => {
  const { isDarkMode, toggleTheme } = useTheme()
  
  return (
    <button className="theme-toggle" onClick={toggleTheme}>
      {isDarkMode ? '🌞 ライトモード' : '🌙 ダークモード'}
    </button>
  )
}
```

### 💡 ポイント
- Context は**頻繁に変更される値**には向かない（パフォーマンスの問題）
- 複数のContextを組み合わせることも可能
- カスタムHookでラップすると使いやすくなる

---

## 🎛️ useReducer - 複雑な状態管理

### 概要
`useReducer`は、複雑な状態ロジックを扱う場合に`useState`の代替として使用します。Reduxのような状態管理パターンを実現できます。

### 実装例: Todo管理（App.jsx）

```jsx
// Reducer関数の定義
const todoReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_TODO':
      return [...state, action.payload]
      
    case 'TOGGLE_TODO':
      return state.map(todo =>
        todo.id === action.payload 
          ? { ...todo, completed: !todo.completed } 
          : todo
      )
      
    case 'DELETE_TODO':
      return state.filter(todo => todo.id !== action.payload)
      
    case 'SET_TODOS':
      return action.payload
      
    default:
      return state
  }
}

// useReducerの使用
const [todos, dispatch] = useReducer(todoReducer, [])

// アクションのディスパッチ
const handleAddTodo = useCallback((text) => {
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
```

### 💡 ポイント
- 状態の更新ロジックが複雑な場合に有効
- アクションベースで状態を管理（予測可能）
- デバッグが容易（どのアクションが実行されたか追跡できる）

### useState vs useReducer の選び方
- **useState**: 単純な状態管理
- **useReducer**: 
  - 複数の値を持つ複雑な状態
  - 次の状態が前の状態に依存する
  - 状態の更新ロジックが複雑

---

## 🧮 useMemo - 計算結果のメモ化

### 概要
`useMemo`は、計算コストの高い処理の結果をメモ化（キャッシュ）し、依存する値が変更されない限り再計算を防ぎます。

### 使用例1: フィルタリングされたTodoリスト（App.jsx）

```jsx
const filteredTodos = useMemo(() => {
  console.log('フィルタリング処理実行')  // デバッグ用
  
  switch (filter) {
    case 'active':
      return todos.filter(todo => !todo.completed)
    case 'completed':
      return todos.filter(todo => todo.completed)
    default:
      return todos
  }
}, [todos, filter])  // todosまたはfilterが変更されたときのみ再計算
```

### 使用例2: 統計情報の計算（App.jsx）

```jsx
const stats = useMemo(() => ({
  total: todos.length,
  completed: todos.filter(todo => todo.completed).length,
  active: todos.filter(todo => !todo.completed).length
}), [todos])  // todosが変更されたときのみ再計算
```

### 💡 ポイント
- **パフォーマンス最適化**のためのHook
- 以下の場合に使用を検討：
  - 計算コストが高い処理
  - 大量のデータを扱う処理
  - 頻繁にレンダリングされるコンポーネント内の処理
- 過度な使用は逆にパフォーマンスを悪化させる可能性がある

---

## 🔧 useCallback - 関数のメモ化

### 概要
`useCallback`は、関数をメモ化し、依存する値が変更されない限り同じ関数インスタンスを返します。

### 使用例: イベントハンドラーの最適化（App.jsx）

```jsx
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
}, [])  // 依存する値がないので、常に同じ関数インスタンス

const handleToggleTodo = useCallback((id) => {
  dispatch({ type: 'TOGGLE_TODO', payload: id })
}, [])

const handleDeleteTodo = useCallback((id) => {
  dispatch({ type: 'DELETE_TODO', payload: id })
}, [])
```

### 💡 ポイント
- **子コンポーネントの不要な再レンダリングを防ぐ**
- `React.memo`と組み合わせて使用すると効果的
- 以下の場合に使用：
  - 子コンポーネントに渡す関数
  - 他のHookの依存配列に含まれる関数
  - 計算コストの高い関数

### useMemo vs useCallback
```jsx
// useMemo: 値をメモ化
const memoizedValue = useMemo(() => computeExpensiveValue(a, b), [a, b])

// useCallback: 関数をメモ化
const memoizedCallback = useCallback(() => doSomething(a, b), [a, b])

// useCallbackは以下と同等
const memoizedCallback = useMemo(() => () => doSomething(a, b), [a, b])
```

---

## 🪝 カスタムHook - ロジックの再利用

### 概要
カスタムHookは、複数のコンポーネント間でステートフルなロジックを再利用するための仕組みです。

### 実装例: useTodos カスタムHook

```jsx
// src/hooks/useTodos.js
import { useReducer, useEffect, useCallback } from 'react'

const todoReducer = (state, action) => {
  // ... reducer の実装
}

export const useTodos = () => {
  const [todos, dispatch] = useReducer(todoReducer, [])

  // ローカルストレージから読み込み
  useEffect(() => {
    const savedTodos = localStorage.getItem('todos')
    if (savedTodos) {
      dispatch({ type: 'SET_TODOS', payload: JSON.parse(savedTodos) })
    }
  }, [])

  // ローカルストレージに保存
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
```

### 使用方法
```jsx
// コンポーネントでの使用
const TodoApp = () => {
  const { todos, addTodo, toggleTodo, deleteTodo } = useTodos()
  
  // ... コンポーネントの実装
}
```

### 💡 カスタムHookの命名規則
- 必ず`use`で始める（例：`useTodos`, `useTheme`, `useAuth`）
- これによりReactがHookのルールを適用できる

---

## ⚛️ React.memo - コンポーネントの最適化

### 概要
`React.memo`は高階コンポーネント（HOC）で、プロップスが変更されない限りコンポーネントの再レンダリングをスキップします。

### 使用例: TodoItemの最適化（TodoItem.jsx）

```jsx
import React, { memo } from 'react'

const TodoItem = memo(({ todo, onToggle, onDelete }) => {
  console.log(`TodoItem ${todo.id} レンダリング`)  // デバッグ用
  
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

TodoItem.displayName = 'TodoItem'  // デバッグツールでの表示名

export default TodoItem
```

### カスタム比較関数を使用する場合
```jsx
const TodoItem = memo(({ todo, onToggle, onDelete }) => {
  // ... コンポーネントの実装
}, (prevProps, nextProps) => {
  // true を返すと再レンダリングをスキップ
  // false を返すと再レンダリングを実行
  return prevProps.todo.id === nextProps.todo.id &&
         prevProps.todo.completed === nextProps.todo.completed &&
         prevProps.todo.text === nextProps.todo.text
})
```

### 💡 ポイント
- **浅い比較**のみ行われる（オブジェクトや配列の中身は比較されない）
- `useCallback`と組み合わせて使用すると効果的
- すべてのコンポーネントに使用する必要はない（パフォーマンスの問題がある場合のみ）

---

## 🏋️ 実践演習

### 演習1: useRefを使った機能追加
TodoFormに自動フォーカス機能を追加してみましょう。

```jsx
// ヒント
import React, { memo, useRef, useEffect } from 'react'

const TodoForm = memo(({ inputValue, setInputValue, onAddTodo }) => {
  const inputRef = useRef(null)
  
  useEffect(() => {
    // ここでフォーカスを設定
  }, [])
  
  // ... 残りの実装
})
```

### 演習2: カスタムHookの作成
ローカルストレージを扱うカスタムHook `useLocalStorage` を作成してみましょう。

```jsx
// ヒント
const useLocalStorage = (key, initialValue) => {
  const [storedValue, setStoredValue] = useState(() => {
    // 初期値の処理
  })
  
  const setValue = (value) => {
    // 値の保存処理
  }
  
  return [storedValue, setValue]
}
```

### 演習3: パフォーマンス最適化
React Developer Toolsを使って、不要な再レンダリングを見つけて最適化してみましょう。

---

## 📝 まとめ

### Hooksを使う際の重要なルール

1. **トップレベルでのみ呼び出す**
   - ループ、条件分岐、ネストした関数の中では使わない

2. **React関数コンポーネントまたはカスタムHookからのみ呼び出す**
   - 通常のJavaScript関数では使わない

### パフォーマンス最適化の指針

1. **測定してから最適化する**
   - React Developer Toolsで実際の問題を確認
   - 推測で最適化しない

2. **適切なHookを選ぶ**
   - 単純な状態: `useState`
   - 複雑な状態: `useReducer`
   - 計算結果: `useMemo`
   - 関数: `useCallback`

3. **過度な最適化を避ける**
   - すべてをメモ化する必要はない
   - パフォーマンスの問題が実際にある場所に集中

### 次のステップ

1. このアプリに新しい機能を追加してみる
2. 他のHooks（useRef、useLayoutEffect など）を試す
3. より複雑なカスタムHookを作成する
4. 状態管理ライブラリ（Redux、Zustand など）と組み合わせる

---

## 🔗 参考リンク

- [React公式ドキュメント - Hooks](https://ja.react.dev/reference/react)
- [React Hooks チートシート](https://react-hooks-cheatsheet.com/)
- [useHooks - カスタムHookのコレクション](https://usehooks.com/)

Happy Coding! 🎉