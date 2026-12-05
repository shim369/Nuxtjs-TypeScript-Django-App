# Nuxt × Django Portfolio

[English](README.md) | **日本語**

サイト: https://nuxt-django-portfolio.vercel.app

| トップページ | 最新の制作物 |
|---|---|
| ![トップページ](docs/screenshot-home.png) | ![最新の制作物](docs/screenshot-works.png) |

Nuxt 4(TypeScript)のフロントエンドと、Django REST Framework の API で作ったポートフォリオサイトです。
制作物とスキルは Django の管理画面で管理し、サイトではキーワード検索とスキルでの絞り込みができる一覧として表示します。
`API_BASE_URL` を設定していないときや API に届かないときは、`frontend/app/data/projects.ts` の固定データを表示するので、frontend だけでも動きます。
1つのリポジトリに `frontend/` と `backend/` を置いています。

| | 技術 |
|---|---|
| frontend | Nuxt 4(SSR)/ Vue 3.5 / TypeScript / @nuxt/fonts |
| backend | Python 3.15(uv)/ Django 6 / Django REST Framework / djoser(トークン認証)/ django-summernote / PostgreSQL |
| デプロイ | Vercel(frontend)/ gunicorn(backend) |

## ページ(frontend)

| パス | 内容 |
|---|---|
| `/` | プロフィールと最新の制作物 |
| `/projects` | 制作物の一覧(キーワード検索・スキルで絞り込み) |
| `/projects/[id]` | 制作物の詳細(技術、説明、サイトと GitHub へのリンク。API のときはフロントエンド・バックエンドの技術と本文も表示)。ID は Django の ID(数字)、固定データのときは名前 |

## API(backend)

| メソッド | パス | 内容 |
|---|---|---|
| GET | `/api/v1/projects/?query=...&skills=1,2` | タイトルのキーワードとスキルの ID で絞り込んだ制作物 |
| GET | `/api/v1/projects/newest/` | 最新の制作物 5 件 |
| GET | `/api/v1/projects/skills/` | スキルの一覧 |
| GET | `/api/v1/projects/{id}/` | 制作物の詳細 |

制作物(タイトル・説明・画像・デモと GitHub のリンク・技術・本文)とスキルは、Django の管理画面から Summernote で編集します。

## 起動方法

### backend

[uv](https://docs.astral.sh/uv/) を使います。`.python-version` の Python(3.15)と `uv.lock` のパッケージを uv が入れます。
PostgreSQL にデータベースを作り（ローカルなら `docker run -d --name portfolio-postgres -e POSTGRES_PASSWORD=... -e POSTGRES_DB=portfolio -p 127.0.0.1:5432:5432 -v portfolio-pgdata:/var/lib/postgresql/data postgres:17` など）、`backend/.env.example` を `backend/.env` にコピーして値を書きます。設置するときは、そのドメインを `ALLOWED_HOSTS` と `CSRF_TRUSTED_ORIGINS` に足します。

```bash
cd backend
uv sync
uv run python manage.py migrate
uv run python manage.py superuser   # .env の SUPERUSER_* から管理ユーザーを作る
uv run python manage.py seed_projects   # 任意。frontend の固定データと同じ制作物を入れる（画像は media/ へ）
uv run python manage.py runserver   # http://127.0.0.1:8000
```

本番では `uv run python manage.py collectstatic --noinput` のあと `uv run gunicorn portfolio_pj.wsgi` で起動します。
`requirements.txt` が必要な設置先では `uv export --no-hashes --format requirements-txt > requirements.txt` で作れます。

`http://127.0.0.1:8000/admin/` からスキルと制作物を追加します。`seed_projects` で入れた制作物は本文（content）が空なので、ここで書きます。

### frontend

```bash
cd frontend
echo "API_BASE_URL=http://127.0.0.1:8000" > .env   # 省略すると固定データを表示
yarn install
yarn dev   # http://localhost:3000
```

API に届かないときに表示する固定データは `frontend/app/data/projects.ts`、そのスクリーンショットは `frontend/public/works/` にあります。

## デプロイ

| | 設定 |
|---|---|
| frontend(Vercel) | Root Directory は `frontend`。`API_BASE_URL` に backend の URL を設定する。ビルド時に読み込むので、変えたら再デプロイする |
| backend | Python と PostgreSQL が使えるサーバーで gunicorn で動かす。設置したドメインを `.env` の `ALLOWED_HOSTS` と `CSRF_TRUSTED_ORIGINS` に足す |

## 履歴について

もとは `-Frontend` / `-Backend` の別リポジトリを submodule でまとめていました。
`git subtree` で取り込んでいるため、分かれていた期間のコミット履歴もこのリポジトリに残っています。
