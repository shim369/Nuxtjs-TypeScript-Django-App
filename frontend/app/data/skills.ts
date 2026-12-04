// スキルの一覧（トップページの Skills と探索ナビで使う）
export interface Skill {
    name: string;
    body: string;
    /** 表示用の実務経験 */
    years: string;
    /** 実務経験の月数（バーの長さに使う） */
    months: number;
    /** いま力を入れているもの */
    now?: boolean;
}

export const skills: Skill[] = [
    { name: 'JavaScript / jQuery', body: 'Webサイト制作・改修全般、Electron / Node.js のデスクトップアプリ開発', years: '8年6ヶ月', months: 102 },
    { name: 'HTML / CSS (Sass)', body: 'コーポレート・EC・LP・イントラサイトのデザインとコーディング', years: '8年3ヶ月', months: 99 },
    { name: 'MySQL / MariaDB', body: 'Webサイト・CMSのデータベース', years: '7年6ヶ月', months: 90 },
    { name: 'PHP', body: 'WordPress、CakePHP 2系 / Smarty の改修、PHP 8.4 への移行対応', years: '6年8ヶ月', months: 80 },
    { name: 'WordPress', body: 'テーマ制作、本体・プラグインの改修（開発停止プラグインを含む）', years: '5年7ヶ月', months: 67 },
    { name: 'Git (GitHub / GitLab)', body: 'ブランチ戦略に基づくマージ・リリース調整、フルリモートでのチーム開発', years: '3年9ヶ月', months: 45 },
    { name: 'C# / .NET (ASP.NET)', body: '.NET バージョンアップ、社内業務ツールの解析・改修、EC サイト改修', years: '11ヶ月', months: 11 },
    { name: 'Python', body: '業務効率化ツール2件を設計・開発・運用。個人開発では 2023年から FastAPI / Streamlit / Django', years: '5ヶ月', months: 5, now: true },
];

export const certifications = [
    { name: 'Python3エンジニア認定実践試験', short: 'Python3 実践試験', date: '2026.10' },
    { name: 'Python3エンジニア認定データ分析実践試験', short: 'データ分析実践試験', date: '2026.04' },
];
