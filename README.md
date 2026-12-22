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

https://github.com/user-attachments/assets/cf21457e-6702-42dc-8446-f22304d023a3

### 2. useCallback の復習

https://github.com/user-attachments/assets/0658d6ab-90f3-4190-a4a4-86711e3e52fa

### 3. ログインの流れ

https://github.com/user-attachments/assets/637daf2b-187a-4f32-86de-b76996405f02

### 4. トースト通知の流れ

https://github.com/user-attachments/assets/23b5688d-9c64-488d-adfd-2a548cada70c

### 5. ユーザーカードの流れ

https://github.com/user-attachments/assets/1474cc5c-1a58-4b59-b6b2-f7904d9acb48

### 6. トースト通知のモック

https://github.com/user-attachments/assets/216038ec-eaeb-4441-a74f-e269dfc59f7c

### 7. ユーザー一覧の取得（useAllUsers）

https://github.com/user-attachments/assets/946c3873-ae36-42d1-916f-7735521d9cf2

### 8. ダイアログ（Dialog）

https://github.com/user-attachments/assets/a47a8d02-5e12-418b-b1c1-46a41cb83a16

### 9. ユーザー詳細モーダル

https://github.com/user-attachments/assets/3b8e07f4-6810-4c34-86d7-61fcdea1234a

### 10. 選択したユーザーの特定（useSelectUsers）

https://github.com/user-attachments/assets/d54e3b12-04d2-4e2a-86ae-9c2355cf794a

### 11. Context（ログインユーザーの共有）

https://github.com/user-attachments/assets/3f0f12da-29bc-451a-83e6-fa5f2bcafec7

### 12. アプリ全体の流れ（まとめ）

https://github.com/user-attachments/assets/29aa03c7-06e6-434e-9c8d-1d9e2a3e2042

### 13. 管理者の判定（isAdmin）

https://github.com/user-attachments/assets/2f90cc19-231f-40bd-a78e-62ef0565abf7

### 14. 管理者のみ編集・更新

https://github.com/user-attachments/assets/e985c94f-9813-41d2-b606-608c982d315a
