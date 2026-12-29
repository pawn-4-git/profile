---
name: add-project
description: >-
  Use this skill in the profile repository when the user asks to add or sync a
  GitHub repository, tool, Chrome extension, or sample project to the profile
  site's Projects page and latest updates.
---

# Add Project (profile repository only)

このスキルは、`profile` リポジトリの自作プロジェクト一覧（`app/projects/projectsData.ts`）に GitHub リポジトリを追加・更新する手順です。

## 対象ファイル
- データ: `app/projects/projectsData.ts`（`projects` 配列の先頭が最新）
- トップページの「最近の制作物」および「最新の活動」（`app/top/updatesData.ts`）は `projects` から自動反映されるため、編集不要。

## 必須ルール
- `id`: 原則としてリポジトリ名（一意の文字列）。
- `updatedAt`: 最終更新日・公開日を `YYYY-MM-DD` 形式で記載する。
- `description`: GitHub の `description` または `README.md` の内容、もしくはユーザーから受け取った内容のみ記載する（不明な内容を推測で書かない）。
- `url`: GitHub リポジトリの URL。
- `demoUrl`: 公開デモサイトがある場合のみ記載（README に公開 URL があれば反映する）。
- 追加前に同じ `url` や `id` が `projects` に存在しないか重複チェックする。
- 作業前が `main` ブランチなら `create-branch` スキルで作業ブランチを作成する。

## 手順

1. ユーザーからリポジトリ URL / 名前を受け取る（GitHub 全体から最新を同期するよう依頼された場合は `https://api.github.com/users/pawn-4-git/repos?sort=updated&per_page=30&type=owner` から非 fork リポジトリを確認する）。
2. `description` が空または未設定の場合は、`https://api.github.com/repos/pawn-4-git/<repo>/readme`（`Accept: application/vnd.github.raw+json`）から `README.md` を取得し、記載内容のみを簡潔に要約して補完する（README に説明がない場合は空欄のままにする）。
3. `app/projects/projectsData.ts` を読み込み、重複がないか確認する。既存エントリがあれば `updatedAt` や `description` を更新する。
4. 新規エントリは `projects` 配列の **先頭（`updatedAt` の降順）** に追加する。
   ```ts
   {
     id: "repo-name",
     name: "repo-name",
     description: "説明文",
     language: "TypeScript",
     url: "https://github.com/pawn-4-git/repo-name",
     updatedAt: "2026-12-29",
   },
   ```
4. 型チェックとビルドを実行してエラーがないことを確認する。
   ```bash
   npx tsc --noEmit && npm run build
   ```
5. 追加・更新したリポジトリ名と検証結果をユーザーに報告する。PR 作成まで求められている場合は `publish-profile` スキルへ進む。
