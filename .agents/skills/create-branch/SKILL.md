---
name: create-branch
description: >-
  Use this skill in the profile repository when the user asks to create a new
  working branch, update main before making edits, or start a new profile update
  task (blog, presentation, books, or design changes).
---

# Create Branch (profile repository only)

このスキルは、この `profile` リポジトリで `main` を最新化し、作業用ブランチを安全に作成するための手順です。

## ルール
- このリポジトリ内でのみ使用する。
- `main` ブランチで直接コンテンツ更新やコミットを行わない。
- 既存の未コミット変更がある場合は、破棄・削除せず `git stash` で退避して新ブランチ作成後に復元する。

## ブランチ命名規則
このリポジトリの慣例に合わせ、以下のいずれかで簡潔な名前を付ける。
- 日付ベース（コンテンツ更新）: `YYYYMMDD_<topic>`（例: `20261229_blog`, `20261229_presen`, `20261229_book`）
- 機能・デザイン変更: `feat/<topic>` または `fix/<topic>`

## 手順

1. 現在の状態とブランチを確認する。
   ```bash
   git status
   git branch --show-current
   ```
2. 未コミット変更がある場合のみ一時退避する。
   ```bash
   git stash push -m "wip: before creating branch"
   ```
3. `main` に切り替えて最新化する（リモートに最新がある場合は `git fetch origin` を先に行う）。
   ```bash
   git checkout main
   git fetch origin
   git merge --ff-only origin/main
   ```
   - fast-forward できない場合は無理にマージ・リセットせず、ユーザーへ状況を報告して確認を取る。
4. 作業用ブランチを作成して切り替える。
   ```bash
   git checkout -b <branch-name>
   ```
5. 手順 2 で退避していた変更がある場合は復元する。
   ```bash
   git stash pop
   ```
6. 最後に `git status` と `git branch --show-current` を確認し、作成したブランチ名とベースコミットをユーザーに報告する。
