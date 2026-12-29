---
name: update-books
description: >-
  Use this skill in the profile repository when the user asks to add a book to
  the reading list (積読), record a finished book (読了) with an optional review,
  or move a book from unread to read on the profile site.
---

# Update Books (profile repository only)

このスキルは、`profile` リポジトリの書籍データ（既読本・積読本）を更新する手順です。

## 対象ファイル
- 既読本: `app/book/readBook.tsx`（`books` 配列の先頭が最新）
- 積読本: `app/book/unReadBook.tsx`（`unreadBooks` 配列の先頭が最新）
- トップページの最新活動（`app/top/updatesData.ts`）は上記 2 配列から自動集約されるため、編集不要。

## 必須ルール
- `date`: `YYYY-MM-DD` 形式（読了日または積読追加日）。
- `title` / `author` / `url` は必須。`imageUrl` と `review`（既読本のみ）は任意。
- 追加前に同じ `title` や `url` の重複がないか確認する。
- 作業前が `main` ブランチなら `create-branch` スキルで作業ブランチを作成する。

## 手順

### 積読本に追加する場合
1. `app/book/unReadBook.tsx` を読み込み、重複がないことを確認する。
2. `unreadBooks` 配列の **先頭（追加日の降順）** に追記する。
   ```ts
   {
       title: "書籍タイトル",
       author: "著者名",
       imageUrl: "https://...",
       url: "https://...",
       date: "2026-12-29"
   },
   ```

### 既読本に追加 / 積読から読了へ移す場合
1. `app/book/unReadBook.tsx` に対象の本があるか確認する。
   - 既にある場合は、その `title` / `author` / `imageUrl` / `url` を引き継ぐ。
   - `unReadBook.tsx` の該当エントリの削除が必要かどうかは、ユーザーに確認してから行う（勝手にエントリやファイルを削除しない）。
2. `app/book/readBook.tsx` の **先頭（読了日の降順）** に追記する。
   ```ts
   {
       title: "書籍タイトル",
       author: "著者名",
       imageUrl: "https://...",
       url: "https://...",
       date: "2026-12-29",
       review: "感想メモ（あれば）"
   },
   ```

## 検証
1. 型チェックとビルドを実行してエラーがないことを確認する。
   ```bash
   npx tsc --noEmit && npm run build
   ```
2. 追加・更新した書籍情報（タイトル・著者・日付・感想の有無）と検証結果をユーザーに報告する。PR作成まで求められている場合は `publish-profile` スキルへ進む。
