---
name: add-presentation
description: >-
  Use this skill in the profile repository when the user asks to add a new talk,
  lightning talk (LT), study session, or Speaker Deck slide to the profile
  site's presentations page and latest updates.
---

# Add Presentation (profile repository only)

このスキルは、`profile` リポジトリの登壇一覧（`app/presentation/presentationEventData.ts`）にイベント・発表資料を追加する手順です。

## 対象ファイル
- データ: `app/presentation/presentationEventData.ts`（`presentationEvents` 配列の先頭が最新）
- トップページの最新活動（`app/top/updatesData.ts`）は `presentationEvents` から自動集約されるため、編集不要。

## 必須ルール
- `id`: 開催日をもとにした 8 桁の数値 `YYYYMMDD`（同日重複がある場合は末尾を調整して一意にする）。
- `date`: 開催日を `YYYY-MM-DD` 形式で記載する。
- `url`: connpass などのイベントページ URL。
- `slideUrl`: Speaker Deck などの発表資料 URL（未公開なら省略可）。
- `thumbnailUrl`: イベントのサムネイル画像 URL（connpass の `media.connpass.com` 等、なければ省略可）。
- 追加前に同じ `url` が存在しないか重複チェックする。
- 作業前が `main` ブランチなら `create-branch` スキルで作業ブランチを作成する。

## 手順

1. ユーザーからイベント URL / イベント名 / Speaker Deck URL を受け取る。
2. 情報が不足している場合は、以下を確認・取得する（connpass イベントは利用可能な場合 `connpass` MCP の検索も活用する）。
   - `title`: イベント名
   - `date`: 開催日（`YYYY-MM-DD`）
   - `url`: イベントページ URL
   - `slideUrl`: 発表資料 URL（あれば）
   - `thumbnailUrl`: サムネイル URL（あれば）
3. `app/presentation/presentationEventData.ts` を読み込み、同じ `url` や `id` の重複がないことを確認する。
4. `presentationEvents` 配列の **先頭（開催日の降順）** に以下の形式で追加する。
   ```ts
   {
       id: 20261229,
       title: 'イベント名',
       date: '2026-12-29',
       url: 'https://example.connpass.com/event/...',
       slideUrl: 'https://speakerdeck.com/pawn_4_s/...',
       thumbnailUrl: 'https://media.connpass.com/thumbs/...'
   },
   ```
5. 型チェックとビルドを実行してエラーがないことを確認する。
   ```bash
   npx tsc --noEmit && npm run build
   ```
6. 変更した内容（イベント名・開催日・資料URL）と検証結果をユーザーに報告する。PR作成まで求められている場合は `publish-profile` スキルへ進む。
