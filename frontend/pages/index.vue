<script setup lang="ts">
import axios from 'axios';
import type { Portfolio } from '@/types/portfolio';

const config = useRuntimeConfig();
const apiUrl = config.public.API_BASE_URL;
const projects = ref<Portfolio[]>([]);
const loading = ref(true);
const year = new Date().getFullYear();

const fetchProjects = async () => {
    try {
        const response = await axios.get<Portfolio[]>(`${apiUrl}/api/v1/projects/newest/`);
        projects.value = response.data;
    } catch (error) {
        console.error('Error fetching projects:', error);
    } finally {
        loading.value = false;
    }
};

onMounted(fetchProjects);

const stats = [
    { value: '2013', label: 'Web制作を始めた年' },
    { value: '5', label: 'Jamstack フレームワークで制作' },
    { value: '4', label: 'Python3エンジニア認定試験に合格' },
    { value: '4.4', suffix: '×', label: '手作業の調査を効率化（Webサイト調査ツール）' },
];

const certifications = [
    { name: 'Python3エンジニア認定実践試験', date: '2026.10' },
    { name: 'Python3エンジニア認定データ分析実践試験', date: '2026.04' },
];

const strengths = [
    { title: '多言語での開発経験', body: 'Java、C#、JavaScript、PHP、Perlなどを実務で扱い、現在はPythonでの開発に注力しています。' },
    { title: '調査から改修まで一貫して', body: '開発が停止したWordPressプラグインのソースコードを読み解いて改修するなど、仕様書だけに頼らず既存コードと実際の動作から問題を解決します。' },
    { title: '課題を見つけて自分で改善', body: 'Webサイト調査ツールをスクラッチで設計・開発し、手作業を4.4倍以上に効率化。pytest・GitHub Actionsで品質を保ちながら改善を続けています。' },
];

const skills = [
    { name: 'JavaScript / jQuery', body: 'Webサイト制作・改修全般、Electron / Node.js のデスクトップアプリ開発', years: '8年6ヶ月' },
    { name: 'HTML / CSS (Sass)', body: 'コーポレート・EC・LP・イントラサイトのデザインとコーディング', years: '8年3ヶ月' },
    { name: 'MySQL / MariaDB', body: 'Webサイト・CMSのデータベース', years: '7年6ヶ月' },
    { name: 'PHP', body: 'WordPress、CakePHP 2系 / Smarty の改修、PHP 8.4 への移行対応', years: '6年8ヶ月' },
    { name: 'WordPress', body: 'テーマ制作、本体・プラグインの改修（開発停止プラグインを含む）', years: '5年7ヶ月' },
    { name: 'Git (GitHub / GitLab)', body: 'ブランチ戦略に基づくマージ・リリース調整、フルリモートでのチーム開発', years: '3年9ヶ月' },
    { name: 'C# / .NET (ASP.NET)', body: '.NET バージョンアップ、社内業務ツールの解析・改修、EC サイト改修', years: '11ヶ月' },
    { name: 'Python', body: '業務効率化ツール2件を設計・開発・運用。個人開発では 2023年から FastAPI / Streamlit / Django', years: '5ヶ月', now: true },
];

useSeoMeta({
    title: 'Shinpei Ohtani | Web Engineer Portfolio',
    description: 'Shinpei Ohtani のポートフォリオ。Nuxt・Next.js・Astro・SvelteKit・Gatsby の制作物と、Python を中心とした開発の記録。'
});
</script>

<template>
    <!-- HERO -->
    <section class="hero" id="top">
        <div class="glow"></div><div class="lines"></div>
        <div class="wrap hero-grid">
            <div>
                <p v-reveal class="eyebrow reveal">Portfolio &mdash; {{ year }}</p>
                <h1 v-reveal class="reveal" style="--d:100ms">Web<br><em>Development</em></h1>
                <div v-reveal class="hero-meta reveal" style="--d:240ms">
                    <div>
                        <p class="label">Name</p>
                        <p class="name">Shinpei Ohtani</p>
                        <p class="role">Web Engineer / System Engineer</p>
                    </div>
                    <p class="lead">2013年からWebサイト制作・Webシステム開発に携わり、Java・C#・JavaScript・PHP・Perlなど複数の言語で、開発から既存システムの保守・改修まで経験してきました。現在はPythonを中心に、業務効率化ツールの開発・運用や個人開発に取り組んでいます。</p>
                </div>
                <div v-reveal class="hero-cta reveal" style="--d:320ms">
                    <a href="#works" class="btn btn-solid">View Projects <span class="arrow">→</span></a>
                    <a href="https://github.com/shim369" target="_blank" rel="noopener noreferrer" class="btn btn-ghost">GitHub <span class="arrow">↗</span></a>
                </div>
            </div>
        </div>
    </section>

    <!-- STATS -->
    <section class="stats">
        <div class="wrap">
            <dl>
                <div v-for="(stat, i) in stats" :key="stat.label" v-reveal class="stat reveal" :style="{ '--d': `${i * 90}ms` }">
                    <dd><span v-count="stat.value">{{ stat.value }}</span><em v-if="stat.suffix">{{ stat.suffix }}</em></dd>
                    <dt>{{ stat.label }}</dt>
                </div>
            </dl>
        </div>
    </section>

    <!-- ABOUT -->
    <section class="about" id="about">
        <div class="wrap about-grid">
            <div>
                <p v-reveal class="eyebrow reveal">01 &mdash; About</p>
                <h2 v-reveal class="section-title reveal" style="--d:80ms">About<br><em>me</em></h2>
                <figure v-reveal class="portrait reveal" style="--d:120ms">
                    <div class="arch"><img src="/portrait.webp" alt="プロフィールのイラスト" width="800" height="800" loading="lazy"></div>
                    <figcaption><span>Shim / shim369</span><span>Japan</span></figcaption>
                </figure>
                <div v-reveal class="certs pc reveal" style="--d:160ms">
                    <h3>Certifications</h3>
                    <ul>
                        <li v-for="cert in certifications" :key="cert.name">{{ cert.name }}<time>{{ cert.date }}</time></li>
                    </ul>
                </div>
            </div>
            <div>
                <ol class="strengths">
                    <li v-for="(item, i) in strengths" :key="item.title" v-reveal class="strength reveal" :style="{ '--d': `${i * 100}ms` }">
                        <span class="no">{{ String(i + 1).padStart(2, '0') }}</span>
                        <div><h3>{{ item.title }}</h3><p>{{ item.body }}</p></div>
                    </li>
                </ol>
                <div class="certs sp">
                    <h3>Certifications</h3>
                    <ul>
                        <li v-for="cert in certifications" :key="cert.name">{{ cert.name }}<time>{{ cert.date }}</time></li>
                    </ul>
                </div>
            </div>
        </div>
    </section>

    <!-- WORKS -->
    <section class="works" id="works">
        <div class="wrap">
            <div class="works-head">
                <div>
                    <p v-reveal class="eyebrow reveal">02 &mdash; Selected Works</p>
                    <h2 v-reveal class="section-title reveal" style="--d:80ms">Latest<br><em>projects</em></h2>
                </div>
                <NuxtLink v-reveal to="/projects" class="btn btn-ghost reveal" style="--d:160ms">すべて見る <span class="arrow">→</span></NuxtLink>
            </div>
            <ul class="works-grid">
                <li v-if="loading" class="empty loading">Loading projects…</li>
                <li v-else-if="!projects.length" class="empty">No projects yet</li>
                <Project v-for="(project, i) in projects" :key="project.id" :project="project" :index="i" :featured="i === 0" />
            </ul>
        </div>
    </section>

    <!-- SKILLS -->
    <section class="skills" id="skills">
        <div class="wrap">
            <div class="skills-head">
                <div>
                    <p v-reveal class="eyebrow reveal">03 &mdash; Skills</p>
                    <h2 v-reveal class="section-title reveal" style="--d:80ms">Tech<br><em>stack</em></h2>
                </div>
                <p v-reveal class="reveal" style="--d:140ms">右側の年数は実務経験の長さです。これまでの土台に加えて、いまは Python を中心に伸ばしています。</p>
            </div>
            <ul class="skill-list">
                <li v-for="(skill, i) in skills" :key="skill.name" v-reveal class="skill reveal" :style="{ '--d': `${(i % 3) * 60}ms` }">
                    <h3>{{ skill.name }}<span v-if="skill.now">now</span></h3>
                    <p>{{ skill.body }}</p>
                    <time>{{ skill.years }}</time>
                </li>
            </ul>
        </div>
    </section>
</template>
