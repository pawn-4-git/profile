---
name: add-blog
description: >-
  Use this skill in the profile repository when the user asks to add a new blog
  article (e.g. Qiita, Hatena Blog, or other technical article URL) to the
  profile site's blog page and latest updates.
---

# Add Blog Post (profile repository only)

このスキルは、`profile` リポジトリのブログ一覧（`app/blog/blogInfo.tsx`）に記事を追加する手順です。

## 対象ファイル
- データ: `app/blog/blogInfo.tsx`（`blogPosts` 配列の先頭が最新）
- サムネイル画像（ローカル保存する場合）: `public/img/`
- トップページの最新活動（`app/top/updatesData.ts`）は `blogPosts` から自動集約されるため、編集不要。

## 必須ルール
- `id`: 投稿日をもとにした 8 桁の数値 `YYYYMMDD`（同日重複がある場合は末尾を調整して一意にする）。
- `date`: `YYYY-MM-DD` 形式。
- `thumbnail`: `public/img/` に保存した画像を使う場合は必ず **`/profile/img/<filename>`** 形式にする（`next.config.ts` の `basePath: "/profile"` に対応するため）。
- 追加前に同じ `url` が `blogPosts` に存在しないか重複チェックする。
- 作業前が `main` ブランチなら `create-branch` スキルで作業ブランチを作成する。

## 手順

1. ユーザーから記事 URL（またはタイトル・日付・要約・サムネイル情報）を受け取る。
2. URL のみ渡された場合は、記事ページから以下を取得する（取得できない項目は推測せずユーザーに確認する）。
   - `title`: 記事タイトル
   - `date`: 公開日（`YYYY-MM-DD`）
   - `summary`: 2〜3文程度の要約（任意、空文字可）
   - `thumbnail`: サムネイル画像（可能であれば `public/img/YYYYMMDD_<slug>.<ext>` に保存して `/profile/img/...` を参照。`public/img/` 内の既存ファイルは削除しない）
3. `app/blog/blogInfo.tsx` を読み込み、同じ `url` や `id` の重複がないことを確認する。
4. `blogPosts` 配列の **先頭（日付の降順）** に以下の形式でエントリを追加する。
   ```ts
   {
       id: 20261229,
       title: "記事タイトル",
       date: "2026-12-29",
       summary: "記事の要約",
       thumbnail: "/profile/img/20261229_example.jpeg",
       url: "https://qiita.com/ho-rai/items/..."
   },
   ```
5. 型チェックとビルドを実行してエラーがないことを確認する。
   ```bash
   npx tsc --noEmit && npm run build
   ```
6. 変更した内容（タイトル・日付・URL・サムネイルパス）と検証結果をユーザーに報告する。PR作成まで求められている場合は `publish-profile` スキルへ進む。
