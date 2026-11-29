# Nuxt × Django Portfolio

[English](README.md) | **日本語**

| トップページ | 「Django」で絞り込んだ制作物の一覧 |
|---|---|
| ![トップページ](docs/screenshot-home.png) | ![Djangoで絞り込んだ一覧](docs/screenshot-projects-django.png) |

Nuxt 3(TypeScript・Tailwind CSS)のフロントエンドと、Django REST Framework の API で作ったポートフォリオサイトです。
制作物とスキルは Django の管理画面で管理し、サイトではキーワード検索とスキルでの絞り込みができる一覧として表示します。
1つのリポジトリに `frontend/` と `backend/` を置いています。

| | 技術 |
|---|---|
| frontend | Nuxt 3(SSR)/ Vue 3 / TypeScript / Tailwind CSS / Nuxt Image / axios |
| backend | Django 5 / Django REST Framework / djoser(トークン認証)/ django-summernote / PostgreSQL |
| デプロイ | Vercel(frontend)/ gunicorn(backend) |

## ページ(frontend)

| パス | 内容 |
|---|---|
| `/` | プロフィールと最新の制作物 |
| `/projects` | 制作物の一覧(キーワード検索・スキルで絞り込み) |
| `/projects/[id]` | 制作物の詳細(フロントエンド・バックエンドの技術、説明、デモと GitHub へのリンク) |

## API(backend)

| メソッド | パス | 内容 |
|---|---|---|
| GET | `/api/v1/projects/?query=...&skills=1,2` | タイトルのキーワードとスキルの ID で絞り込んだ制作物 |
| GET | `/api/v1/projects/newest/` | 最新の制作物 |
| GET | `/api/v1/projects/skills/` | スキルの一覧 |
| GET | `/api/v1/projects/{id}/` | 制作物の詳細 |

制作物(タイトル・説明・画像・デモと GitHub のリンク・技術・本文)とスキルは、Django の管理画面から Summernote で編集します。

## 起動方法

### backend

PostgreSQL にデータベースを作り、`backend/.env.example` を `backend/.env` にコピーして値を書きます。

```bash
cd backend
python -m venv venv
source venv/bin/activate   # Windows: venv\Scripts\activate
pip install -r requirements.txt
python manage.py migrate
python manage.py superuser   # .env の SUPERUSER_* から管理ユーザーを作る
python manage.py runserver   # http://127.0.0.1:8000
```

`http://127.0.0.1:8000/admin/` からスキルと制作物を追加します。

### frontend

```bash
cd frontend
echo "API_BASE_URL=http://127.0.0.1:8000" > .env
yarn install
yarn dev   # http://localhost:3000
```

## 履歴について

もとは `-Frontend` / `-Backend` の別リポジトリを submodule でまとめていました。
`git subtree` で取り込んでいるため、分かれていた期間のコミット履歴もこのリポジトリに残っています。
