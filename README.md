# Nuxt Portfolio (Django REST Framework API)

**English** | [日本語](README.ja.md)

A portfolio site built with Nuxt 3 (TypeScript, Tailwind CSS).
Project data comes from a Django REST Framework API, and the project list can be filtered by keyword and by skill.

| | Stack |
|---|---|
| frontend | Nuxt 3 (SSR) / Vue 3 / TypeScript / Tailwind CSS / Nuxt Image / axios |
| API | Django REST Framework (separate repository) |

## Pages

| Path | Content |
|---|---|
| `/` | Profile and the newest projects |
| `/projects` | Project list with keyword search and skill filters |
| `/projects/[id]` | Project detail: frontend / backend stack, description, demo and GitHub links |

## API endpoints used

| Path | Description |
|---|---|
| `/api/v1/projects/newest/` | Newest projects |
| `/api/v1/projects/?query=...&skills=...` | Projects filtered by keyword and skills |
| `/api/v1/projects/skills/` | Skill list |
| `/api/v1/projects/{id}/` | Project detail |

## Getting started

Create `.env` with the base URL of the API.

```bash
API_BASE_URL=http://127.0.0.1:8000
```

```bash
yarn install
yarn dev   # http://localhost:3000
```
