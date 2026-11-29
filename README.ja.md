# Nuxt Portfolio (Django REST Framework API)

[English](README.md) | **日本語**

Nuxt 3(TypeScript・Tailwind CSS)で作ったポートフォリオサイトです。
制作物のデータは Django REST Framework の API から取得し、一覧はキーワードとスキルで絞り込めます。

| | 技術 |
|---|---|
| frontend | Nuxt 3(SSR)/ Vue 3 / TypeScript / Tailwind CSS / Nuxt Image / axios |
| API | Django REST Framework(別リポジトリ) |

## ページ

| パス | 内容 |
|---|---|
| `/` | プロフィールと最新の制作物 |
| `/projects` | 制作物の一覧(キーワード検索・スキルで絞り込み) |
| `/projects/[id]` | 制作物の詳細(フロントエンド・バックエンドの技術、説明、デモと GitHub へのリンク) |

## 使っている API

| パス | 内容 |
|---|---|
| `/api/v1/projects/newest/` | 最新の制作物 |
| `/api/v1/projects/?query=...&skills=...` | キーワードとスキルで絞り込んだ制作物 |
| `/api/v1/projects/skills/` | スキルの一覧 |
| `/api/v1/projects/{id}/` | 制作物の詳細 |

## 起動方法

`.env` を作り、API のベース URL を書きます。

```bash
API_BASE_URL=http://127.0.0.1:8000
```

```bash
yarn install
yarn dev   # http://localhost:3000
```
