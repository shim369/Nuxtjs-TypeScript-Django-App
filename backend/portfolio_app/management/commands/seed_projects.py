"""
frontend の固定データ（frontend/app/data/projects.ts）と同じ制作物を登録する。

    uv run python manage.py seed_projects

何度実行してもタイトルで探して上書きするので、重複はしない。
画像は frontend/public/works/ から media/ にコピーする（すでに画像があれば触らない）。
本文（content）は空のまま入れるので、管理画面で書く。
"""
from pathlib import Path

from django.conf import settings
from django.contrib.auth import get_user_model
from django.core.files import File
from django.core.management.base import BaseCommand, CommandError
from django.db import transaction

from portfolio_app.models import Project, Skill

GH = 'https://github.com/shim369/'
WORKS_DIR = Path(settings.BASE_DIR).parent / 'frontend' / 'public' / 'works'

# 表示順（先頭がトップページの大きいカード）。新しい順に並ぶので、後ろから登録する
PROJECTS = [
    {
        'title': 'Python-Web-Analyzer',
        'skill': 'Python',
        'description': 'Excelのドメイン一覧からSSL対応・CMS・ページ数を並列クロールで解析し、評価を付けるStreamlitアプリ。実務で使っています。',
        'github_repo': f'{GH}Python-Web-Analyzer',
        'frontend': 'Streamlit',
        'backend': 'Python',
    },
    {
        'title': 'Python-Health-Insight-Agent',
        'skill': 'Python',
        'description': '食事・運動・睡眠ログを分析するAIエージェント。計算はコード、説明はAIと役割を分け、根拠つきで回答します。',
        'github_repo': f'{GH}Python-Health-Insight-Agent',
        'backend': 'Python',
    },
    {
        'title': 'NUXT BASE',
        'skill': 'Nuxt',
        'description': '同じ microCMS のブログを Nuxt 4（SSR）で組んだサイト。GSAP ScrollTrigger でマスクが広がって現れるヒーローが特徴です。',
        'demo_link': 'https://nuxtbase-gsap.vercel.app',
        'frontend': 'Nuxt 4 / GSAP',
        'backend': 'microCMS',
        'image': 'nuxtbase.webp',
    },
    {
        'title': 'NEXT BASE',
        'skill': 'Next.js',
        'description': 'Next.js 16 の Cache Components と microCMS の Webhook で、更新がすぐ届く静的配信サイト。',
        'demo_link': 'https://nextbase-gsap.vercel.app',
        'frontend': 'Next.js 16',
        'backend': 'microCMS',
        'image': 'nextbase.webp',
    },
    {
        'title': 'Python-AI-Chat',
        'skill': 'Python',
        'description': 'Gemini の function calling を使った手動エージェントループのAIチャット。FastAPI と Next.js を Vercel で動かしています。',
        'demo_link': 'https://python-ai-chat-portfolio.vercel.app',
        'frontend': 'Next.js',
        'backend': 'FastAPI',
    },
]


class Command(BaseCommand):
    help = 'frontend の固定データと同じ制作物を登録する'

    @transaction.atomic
    def handle(self, *args, **options):
        user = get_user_model().objects.filter(is_superuser=True).order_by('id').first()
        if user is None:
            raise CommandError('管理ユーザーがいません。先に `manage.py superuser` を実行してください')

        for data in reversed(PROJECTS):
            data = dict(data)
            skill, _ = Skill.objects.get_or_create(title=data.pop('skill'))
            image = data.pop('image', None)
            defaults = {
                'demo_link': '',
                'github_repo': '',
                'frontend': '',
                'backend': '',
                **data,
                'skill': skill,
            }
            project, created = Project.objects.get_or_create(
                title=data['title'],
                defaults={**defaults, 'content': '', 'created_by': user},
            )
            if not created:
                for key, value in defaults.items():
                    setattr(project, key, value)

            if image and not project.big_image:
                path = WORKS_DIR / image
                if not path.exists():
                    raise CommandError(f'画像が見つかりません: {path}')
                with path.open('rb') as f:
                    project.big_image.save(image, File(f), save=False)
                    project.small_image.name = project.big_image.name

            project.save()
            self.stdout.write(f"{'追加' if created else '更新'}: {project.title}")
