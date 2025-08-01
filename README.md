# React Hooks 学習用 Todoアプリ

React Hooksを実践的に学べるTodoアプリケーションです。

## 🚀 はじめ方

```bash
# 依存関係のインストール
npm install

# 開発サーバーの起動
npm run dev
```

## 📚 学習教材

**[REACT_HOOKS_TUTORIAL.md](./REACT_HOOKS_TUTORIAL.md)** に詳細な学習教材があります。

この教材では以下のHooksについて、実際のコードを通じて学べます：

- **useState** - 基本的な状態管理
- **useEffect** - 副作用の処理（ローカルストレージ連携）
- **useContext** - グローバルな状態管理（テーマ切り替え）
- **useReducer** - 複雑な状態管理（Todo管理）
- **useMemo** - 計算結果のメモ化
- **useCallback** - 関数のメモ化
- **カスタムHook** - ロジックの再利用
- **React.memo** - コンポーネントの最適化

## 🎯 アプリの機能

- ✅ Todoの追加・削除・完了状態の切り替え
- 🎨 ダークモード/ライトモードの切り替え
- 💾 ローカルストレージへの自動保存
- 🔍 フィルタリング機能（すべて/未完了/完了済み）
- 📊 統計情報の表示

## 📂 ファイル構成

```
src/
├── App.jsx              # メインコンポーネント（useReducer, useMemo, useCallback使用）
├── components/          
│   ├── TodoForm.jsx     # Todo入力フォーム（React.memo使用）
│   ├── TodoList.jsx     # Todoリスト表示（React.memo使用）
│   ├── TodoItem.jsx     # 個別のTodoアイテム（React.memo使用）
│   ├── Stats.jsx        # 統計情報（React.memo使用）
│   ├── ThemeToggle.jsx  # テーマ切り替え（useContext使用）
│   ├── FilterButtons.jsx # フィルター（React.memo使用）
│   └── HooksInfo.jsx    # Hooks説明表示
├── contexts/           
│   └── ThemeContext.jsx # テーマContext（createContext, useContext使用）
└── hooks/              
    └── useTodos.js      # カスタムHook（useReducer, useEffect, useCallback使用）
```

## 🔍 コードの確認方法

1. 各ファイルを開いて、どのHookがどのように使われているか確認
2. React Developer Toolsを使って、コンポーネントの状態や再レンダリングを観察
3. 教材を読みながら、実際にコードを変更して動作を確認

## 🎓 学習の進め方

1. まず`REACT_HOOKS_TUTORIAL.md`を読んで概要を理解
2. アプリを起動して実際の動作を確認
3. 各Hookの実装部分のコードを読む
4. 教材の演習問題に挑戦
5. 自分で新しい機能を追加してみる

Happy Learning! 🚀