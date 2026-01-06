# RAG2 フロントエンド

PDF規約ファイルを検索するRAG検索チャットボットのフロントエンドアプリケーションです。

## 機能

- ChatGPT風のチャットUI
- 質問履歴の自動保存（ローカルストレージ）
- 参照ページ番号の表示
- リアルタイムのローディング表示
- レスポンシブデザイン

## 技術スタック

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- React 18

## セットアップ

### 依存関係のインストール

```bash
npm install
```

### 開発サーバーの起動

```bash
npm run dev
```

ブラウザで [http://localhost:3000](http://localhost:3000) を開いてください。

## バックエンドとの連携

このフロントエンドは、FastAPIバックエンド（`http://localhost:8000`）と連携することを想定しています。

### 期待されるAPIエンドポイント

```
POST http://localhost:8000/api/ask
Content-Type: application/json

{
  "question": "秘密保持義務の期間はどう定められていますか？"
}
```

### 期待されるレスポンス形式

```json
{
  "answer": "秘密保持義務の期間は5年間。",
  "page_reference": 4
}
```

または

```json
{
  "response": "秘密保持義務の期間は5年間。",
  "page": 4
}
```

## プロジェクト構造

```
.
├── app/
│   ├── layout.tsx      # ルートレイアウト
│   ├── page.tsx        # メインページ
│   └── globals.css     # グローバルスタイル
├── components/
│   ├── ChatMessage.tsx # メッセージ表示コンポーネント
│   └── ChatInput.tsx   # 入力欄コンポーネント
├── types/
│   └── message.ts      # メッセージ型定義
└── package.json
```

## 今後の拡張予定

- PDF差し替え機能（GUIから）
- 質問履歴のエクスポート/インポート
- ダークモード対応
- Teamsボット化

















