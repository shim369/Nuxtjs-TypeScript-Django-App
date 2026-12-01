// 制作物の固定データ。並び順がそのまま表示順（先頭がトップページの大きいカード）
// API_BASE_URL の Django API に届かないとき（未設定・停止中・登録 0 件）はこのデータを表示する。
export interface Project {
    id: string;
    title: string;
    skill: string;
    description: string;
    /** サイトの URL（公開しているもの） */
    demo?: string;
    /** GitHub リポジトリの URL */
    github?: string;
    /** public/ からのパス、または絶対 URL。無ければタイトルを文字で見せるカバーになる */
    image?: string;
    /** 以下は Django API の詳細にだけある項目 */
    frontend?: string;
    backend?: string;
    /** 管理画面（Summernote）で書いた本文の HTML */
    content?: string;
}

const GH = 'https://github.com/shim369/';

export const projects: Project[] = [
    {
        id: 'python-web-analyzer',
        title: 'Python-Web-Analyzer',
        skill: 'Python',
        description: 'Excelのドメイン一覧からSSL対応・CMS・ページ数を並列クロールで解析し、評価を付けるStreamlitアプリ。実務で使っています。',
        github: `${GH}Python-Web-Analyzer`,
    },
    {
        id: 'python-health-insight-agent',
        title: 'Python-Health-Insight-Agent',
        skill: 'Python',
        description: '食事・運動・睡眠ログを分析するAIエージェント。計算はコード、説明はAIと役割を分け、根拠つきで回答します。',
        github: `${GH}Python-Health-Insight-Agent`,
    },
    {
        id: 'nuxt-base',
        title: 'NUXT BASE',
        skill: 'Nuxt',
        description: '同じ microCMS のブログを Nuxt 4（SSR）で組んだサイト。GSAP ScrollTrigger でマスクが広がって現れるヒーローが特徴です。',
        demo: 'https://nuxtbase-gsap.vercel.app',
        image: '/works/nuxtbase.webp',
    },
    {
        id: 'next-base',
        title: 'NEXT BASE',
        skill: 'Next.js',
        description: 'Next.js 16 の Cache Components と microCMS の Webhook で、更新がすぐ届く静的配信サイト。',
        demo: 'https://nextbase-gsap.vercel.app',
        image: '/works/nextbase.webp',
    },
    {
        id: 'python-ai-chat',
        title: 'Python-AI-Chat',
        skill: 'Python',
        description: 'Gemini の function calling を使った手動エージェントループのAIチャット。FastAPI と Next.js を Vercel で動かしています。',
        demo: 'https://python-ai-chat-portfolio.vercel.app',
    },
];

export const findProject = (id: string) => projects.find((p) => p.id === id);
