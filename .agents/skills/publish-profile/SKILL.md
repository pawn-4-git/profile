---
name: publish-profile
description: >-
  Use this skill in the profile repository when the user asks to verify, commit,
  push, or open a pull request to publish updates to GitHub Pages.
---

# Publish Profile (profile repository only)

このスキルは、`profile` リポジトリの変更を検証し、コミット・push・PR 作成までを行う手順です。

## 必須ルール
- `main` ブランチへ直接コミット・push しない。現在が `main` なら先に `create-branch` スキルで作業ブランチを作成する。
- 既存の未関連変更や秘密情報（`.env.local` など）をステージしない。
- ファイル・フォルダの削除は行わない。

## 手順

1. 現在のブランチと差分を確認する。
   ```bash
   git branch --show-current
   git status
   git diff --stat
   ```
2. 型チェックと静的ビルドを実行する。
   ```bash
   npx tsc --noEmit && npm run build
   ```
   エラーが出た場合は原因を解消してから先へ進む。
3. 対象ファイルだけを指定してステージし、分かりやすい日本語メッセージでコミットする。
   ```bash
   git add <target-files>
   git commit -m "<変更内容の簡潔な要約>"
   ```
4. リモートへ push する。
   ```bash
   git push -u origin <current-branch>
   ```
5. `gh` CLI が利用可能なら Pull Request を作成する（タイトル・本文は変更内容の要約と検証結果を含める）。
   ```bash
   gh pr create --title "<PRタイトル>" --body "<変更内容と検証結果>"
   ```
   `gh` が未認証・利用不可の場合は push 済みのブランチ名を伝えて手動での PR 作成手順を案内する。
6. 作成された PR URL（またはブランチ名）、コミットメッセージ、検証結果をユーザーに報告する。GitHub Pages への反映は `main` マージ後に `.github/workflows/nextjs.yml` で自動実行されることも添える。
