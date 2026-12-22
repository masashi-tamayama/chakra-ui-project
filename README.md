# ユーザー管理アプリ

React + TypeScript + Chakra UI v3 で作った、ユーザー管理アプリです。
ログインしたユーザーの権限（管理者かどうか）によって、ユーザー情報を編集できるかどうかが変わります。

## 主な機能

- ログイン（ユーザー ID を入力して、API で本人確認）
- ログイン成功・失敗のトースト通知
- ユーザー一覧の表示（API から取得）
- ユーザーカードをクリックして、詳細モーダルを表示
- 管理者（ID: 10）のみ、ユーザー情報を編集して更新ボタンを表示

## 技術スタック

| 種類 | 使用技術 |
|---|---|
| UI | React 19 / Chakra UI v3 |
| 言語 | TypeScript |
| ルーティング | React Router |
| 通信 | axios（[JSONPlaceholder](https://jsonplaceholder.typicode.com/) の API を使用） |
| ビルド | Vite |

## 動かし方

```bash
npm install
npm run dev
```

ブラウザで `http://localhost:5173` を開きます。
ログイン画面でユーザー ID（1〜10）を入力します。ID `10` でログインすると、管理者になります。

## ディレクトリ構成

```
src/
├── components/
│   ├── atoms/       最小単位の部品（ボタンなど）
│   ├── molecules/   atoms を組み合わせた部品（メニューなど）
│   ├── organisms/   まとまった機能を持つ部品（ユーザーカード、詳細モーダルなど）
│   ├── templates/   ページの共通レイアウト
│   └── pages/       各ページ
├── hooks/           カスタムフック（API 通信、ログイン、ユーザー選択など）
├── providers/       Context Provider（ログインユーザーの共有）
├── router/          ルーティング設定
└── types/           型定義
```

## 解説動画

学習した内容を、機能ごとに解説した動画です。

### 1. useCallback

<!-- 1.react-usecallback.mp4 をここにドラッグ＆ドロップ -->

### 2. useCallback の復習

<!-- 2.react-usecallback-recap-pc.mp4 をここにドラッグ＆ドロップ -->

### 3. ログインの流れ

<!-- 3.login-flow-pc.mp4 をここにドラッグ＆ドロップ -->

### 4. トースト通知の流れ

<!-- 4.toast-flow-pc.mp4 をここにドラッグ＆ドロップ -->

### 5. ユーザーカードの流れ

<!-- 5.usercard-flow-pc.mp4 をここにドラッグ＆ドロップ -->

### 6. トースト通知のモック

<!-- 6.toast-mock-pc.mp4 をここにドラッグ＆ドロップ -->

### 7. ユーザー一覧の取得（useAllUsers）

<!-- 7.allusers-pc.mp4 をここにドラッグ＆ドロップ -->

### 8. ダイアログ（Dialog）

<!-- 8.dialog-pc.mp4 をここにドラッグ＆ドロップ -->

### 9. ユーザー詳細モーダル

<!-- 9.modal-pc.mp4 をここにドラッグ＆ドロップ -->

### 10. 選択したユーザーの特定（useSelectUsers）

<!-- 10.selected-user-pc.mp4 をここにドラッグ＆ドロップ -->

### 11. Context（ログインユーザーの共有）

<!-- 11.context-pc.mp4 をここにドラッグ＆ドロップ -->

### 12. アプリ全体の流れ（まとめ）

<!-- 12.world-pc.mp4 をここにドラッグ＆ドロップ -->

### 13. 管理者の判定（isAdmin）

<!-- 13.isadmin-pc.mp4 をここにドラッグ＆ドロップ -->

### 14. 管理者のみ編集・更新

<!-- 14.edit-pc.mp4 をここにドラッグ＆ドロップ -->
