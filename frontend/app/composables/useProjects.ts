import { findProject, projects as fixedProjects, type Project } from '~/data/projects';

// Django（backend/portfolio_app/serializers.py）が返す形
interface ApiProject {
    id: number | string;
    title: string;
    description: string;
    small_image?: string | null;
    big_image?: string | null;
    demo_link?: string;
    github_repo?: string;
    skill_title?: string;
    frontend?: string;
    backend?: string;
    content?: string;
}

const TIMEOUT_MS = 5000;

/** API_BASE_URL（末尾の / は除く）。未設定なら空文字 */
export function useApiBase(): string {
    const base = String(useRuntimeConfig().public.apiBaseUrl || '');
    return base.replace(/\/+$/, '');
}

function absolute(path: string, base: string) {
    if (/^https?:\/\//.test(path)) return path;
    return `${base}${path.startsWith('/') ? '' : '/'}${path}`;
}

function toProject(p: ApiProject, base: string): Project {
    const image = p.big_image || p.small_image;
    return {
        id: String(p.id),
        title: p.title,
        skill: p.skill_title || 'Other',
        description: p.description,
        demo: p.demo_link || undefined,
        github: p.github_repo || undefined,
        image: image ? absolute(image, base) : undefined,
        frontend: p.frontend || undefined,
        backend: p.backend || undefined,
        content: p.content || undefined,
    };
}

function warnFallback(error: unknown) {
    console.warn('[projects] Django API に届かないため固定データを表示します:', (error as Error)?.message ?? error);
}

/**
 * 制作物の一覧。API に届けば Django のデータ、届かなければ固定データ。
 * kind: 'newest' はトップページ用（API の /newest/ を使う）
 */
export async function useProjects(kind: 'all' | 'newest' = 'all') {
    const base = useApiBase();
    const { data } = await useAsyncData(`projects-${kind}`, async () => {
        if (!base) return null;
        try {
            const path = kind === 'newest' ? '/api/v1/projects/newest/' : '/api/v1/projects/';
            const list = await $fetch<ApiProject[]>(`${base}${path}`, { timeout: TIMEOUT_MS });
            // 設置直後で 1 件も登録していないときも固定データにする
            return Array.isArray(list) && list.length > 0 ? list.map((p) => toProject(p, base)) : null;
        } catch (error) {
            warnFallback(error);
            return null;
        }
    });

    return {
        projects: computed<Project[]>(() => data.value ?? fixedProjects),
        source: computed<'api' | 'fixed'>(() => (data.value ? 'api' : 'fixed')),
    };
}

/** 制作物の詳細。数字の ID は API、それ以外（固定データの slug）は固定データから探す */
export async function useProject(id: string) {
    const base = useApiBase();
    const { data } = await useAsyncData(`project-${id}`, async () => {
        if (base && /^\d+$/.test(id)) {
            try {
                return toProject(await $fetch<ApiProject>(`${base}/api/v1/projects/${id}/`, { timeout: TIMEOUT_MS }), base);
            } catch (error) {
                warnFallback(error);
            }
        }
        return findProject(id) ?? null;
    });
    return data;
}
