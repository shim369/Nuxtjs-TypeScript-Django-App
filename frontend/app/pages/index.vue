<script setup lang="ts">
import { certifications, skills } from '~/data/skills';
import { clamp, motion, onFrame } from '~/lib/motion';

const { projects } = await useProjects('newest');
const year = new Date().getFullYear();

const stats = [
    { value: '2013', label: 'Web制作を始めた年' },
    { value: '5', label: 'Jamstack フレームワークで制作' },
    { value: '4', label: 'Python3エンジニア認定試験に合格' },
    { value: '4.4', suffix: '×', label: '手作業の調査を効率化（Webサイト調査ツール）' },
];

const strengths = [
    { title: '多言語での開発経験', body: 'Java、C#、JavaScript、PHP、Perlなどを実務で扱い、現在はPythonでの開発に注力しています。' },
    { title: '調査から改修まで一貫して', body: '開発が停止したWordPressプラグインのソースコードを読み解いて改修するなど、仕様書だけに頼らず既存コードと実際の動作から問題を解決します。' },
    { title: '課題を見つけて自分で改善', body: 'Webサイト調査ツールをスクラッチで設計・開発し、手作業を4.4倍以上に効率化。pytest・GitHub Actionsで品質を保ちながら改善を続けています。' },
];

// 見出しは上の行ほど速くスクロールで抜けていく
const heroLines = [
    { text: 'Crafting', speed: 0.34 },
    { text: 'Digital', speed: 0.27, cls: 'g-digital' },
    { text: 'Systems', speed: 0.20, cls: 'g-systems' },
    { text: 'In Pure', speed: 0.13 },
    { text: 'Motion.', speed: 0.06 },
];

const maxMonths = Math.max(...skills.map((s) => s.months));
const barWidth = (months: number) => `${Math.max(6, months / maxMonths * 100)}%`;

/* ---------- DEPTH（スクロール連動の多層パララックス） ---------- */
const depthSteps = [
    { word: 'Read', sub: '既存コードを読み解く' },
    { word: 'Fix', sub: '調査から改修まで一貫して' },
    { word: 'Improve', sub: '課題を見つけて自分で改善' },
];
const depthChips = [
    { label: 'Python', left: 12, top: 22, z: 1.6 },
    { label: 'FastAPI', left: 72, top: 18, z: 2.2 },
    { label: 'PHP 8.4', left: 80, top: 64, z: 1.2 },
    { label: 'WordPress', left: 18, top: 70, z: 2.6 },
    { label: 'Nuxt', left: 44, top: 12, z: 0.8 },
    { label: 'pytest', left: 58, top: 80, z: 1.9 },
    { label: 'C# / .NET', left: 6, top: 46, z: 1.1 },
    { label: 'GitHub Actions', left: 88, top: 40, z: 2.8 },
];
const depthOrbs = [
    { size: '46vw', color: 'var(--c1)' },
    { size: '34vw', color: 'var(--c2)' },
    { size: '26vw', color: 'var(--c3)' },
];
const depthStep = ref(0);

const heroMasks = ref<HTMLElement[]>([]);
const depthSec = ref<HTMLElement | null>(null);
const depthBack = ref<HTMLElement | null>(null);
const depthMid = ref<HTMLElement | null>(null);
const depthFront = ref<HTMLElement | null>(null);
const depthWord = ref<HTMLElement | null>(null);
const depthBar = ref<HTMLElement | null>(null);
const orbs = ref<HTMLElement[]>([]);
const chips = ref<HTMLElement[]>([]);
const worksBg = ref<HTMLElement | null>(null);

function update() {
    const vh = innerHeight;
    const smooth = motion.smooth;
    if (smooth < vh * 1.2) {
        heroMasks.value.forEach((el, i) => {
            el.style.transform = `translate3d(0,${(-smooth * heroLines[i]!.speed).toFixed(1)}px,0)`;
        });
    }
    // Works の背景文字は横方向へ
    const bg = worksBg.value;
    if (bg?.parentElement) {
        const r = bg.parentElement.getBoundingClientRect();
        bg.style.transform = `translate3d(${(r.top * 0.35 - 200).toFixed(1)}px,0,0)`;
    }
    // DEPTH: 固定ステージ内の多層移動
    const sec = depthSec.value;
    if (!sec || !depthBack.value || !depthMid.value || !depthFront.value) return;
    const dr = sec.getBoundingClientRect();
    if (!(dr.bottom > 0 && dr.top < vh)) return;
    const prog = clamp(-dr.top / (dr.height - vh), 0, 1);
    const mx = motion.mouse.sx * 40, my = motion.mouse.sy * 40;
    depthBack.value.style.transform = `translate3d(${(-prog * 30 + mx * 0.4).toFixed(1)}vw,${(my * 0.4).toFixed(1)}px,0) scale(${(1 + prog * 0.3).toFixed(3)})`;
    depthMid.value.style.transform = `translate3d(${mx.toFixed(1)}px,${((0.5 - prog) * 30 + my * 0.02).toFixed(2)}vh,0) scale(${(0.9 + Math.sin(prog * Math.PI) * 0.15).toFixed(3)})`;
    depthFront.value.style.transform = `translate3d(${(mx * 1.6).toFixed(1)}px,${((0.5 - prog) * 60).toFixed(2)}vh,0)`;
    const [o1, o2, o3] = orbs.value;
    if (o1) o1.style.transform = `translate3d(${(-20 + prog * 50).toFixed(1)}vw,${(-10 + prog * 20).toFixed(1)}vh,0)`;
    if (o2) o2.style.transform = `translate3d(${(25 - prog * 45).toFixed(1)}vw,${(15 - prog * 35).toFixed(1)}vh,0)`;
    if (o3) o3.style.transform = `translate3d(${(5 + Math.sin(prog * 6) * 15).toFixed(1)}vw,${(25 - prog * 10).toFixed(1)}vh,0)`;
    chips.value.forEach((c, i) => {
        const z = depthChips[i]!.z;
        c.style.transform = `translate3d(${(mx * z * 0.6).toFixed(1)}px,${((0.5 - prog) * z * 70 + my * z * 0.5).toFixed(1)}vh,0)`;
        c.style.opacity = String(clamp(1 - Math.abs(prog - 0.5) * 1.4, 0.15, 1));
    });
    depthStep.value = Math.min(2, Math.floor(prog * 3));
    depthBar.value?.style.setProperty('--p', prog.toFixed(3));
}

watch(depthStep, () => {
    if (motion.reduce) return;
    depthWord.value?.animate(
        [{ opacity: 0, transform: 'translateY(40px)', filter: 'blur(12px)' }, { opacity: 1, transform: 'none', filter: 'blur(0)' }],
        { duration: 900, easing: 'cubic-bezier(.22,1,.36,1)' },
    );
});

// About の強み：マウス位置に光を追従させる
const onStrengthMove = (e: PointerEvent) => {
    const el = e.currentTarget as HTMLElement;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${(e.clientX - r.left) / r.width * 100}%`);
};

let stop: (() => void) | undefined;
onMounted(() => { stop = onFrame(update); });
onBeforeUnmount(() => stop?.());

useSeoMeta({
    title: 'Shinpei Ohtani | Web Engineer Portfolio',
    description: 'Shinpei Ohtani のポートフォリオ。Nuxt・Next.js などの制作物と、Python を中心とした開発の記録。'
});
</script>

<template>
    <!-- HERO -->
    <section id="top" class="hero">
        <div class="lines"></div>
        <div v-speed="-0.25" class="hero-ghost" aria-hidden="true">WEB</div>
        <div class="wrap hero-inner">
            <p v-reveal class="eyebrow rv">Portfolio &mdash; {{ year }}</p>
            <h1 v-reveal aria-label="Crafting digital systems in pure motion.">
                <span v-for="(line, i) in heroLines" :key="line.text" ref="heroMasks" class="mask" aria-hidden="true">
                    <span :class="line.cls" :style="{ '--d': `${120 + i * 100}ms` }">{{ line.text }}</span>
                </span>
            </h1>
            <div v-reveal v-speed="0.06" class="hero-meta rv" style="--d:500ms">
                <div>
                    <p class="label">Name</p>
                    <p class="name">Shinpei Ohtani</p>
                    <p class="role">Web Engineer / System Engineer</p>
                </div>
                <p class="lead">2013年からWebサイト制作・Webシステム開発に携わり、Java・C#・JavaScript・PHP・Perlなど複数の言語で、開発から既存システムの保守・改修まで経験してきました。現在はPythonを中心に、業務効率化ツールの開発・運用や個人開発に取り組んでいます。</p>
            </div>
            <div v-reveal class="hero-cta rv" style="--d:650ms">
                <a href="#works" class="btn btn-solid" data-cursor="View">View Projects <span class="arrow">→</span></a>
                <a href="https://github.com/shim369" target="_blank" rel="noopener noreferrer" class="btn">GitHub <span class="arrow">↗</span></a>
            </div>
        </div>
        <div class="scroll-cue" aria-hidden="true">SCROLL<i></i></div>
    </section>

    <!-- STATS -->
    <section class="stats" aria-label="数字で見る経歴">
        <div class="wrap">
            <dl>
                <div v-for="(stat, i) in stats" :key="stat.label" v-reveal class="stat rv" :style="{ '--d': `${i * 90}ms` }">
                    <dd><span v-count="stat.value">{{ stat.value }}</span><em v-if="stat.suffix">{{ stat.suffix }}</em></dd>
                    <dt>{{ stat.label }}</dt>
                </div>
            </dl>
        </div>
    </section>

    <!-- ABOUT -->
    <section id="about" class="about">
        <div class="wrap about-grid">
            <div>
                <p v-reveal class="eyebrow rv">01 &mdash; About</p>
                <h2 v-reveal class="section-title rv" style="--d:80ms">About<br><em class="grad-text">me</em></h2>
                <figure v-reveal class="portrait rv" style="--d:140ms">
                    <div class="arch"><div class="arch-in"><img src="/portrait.webp" alt="ポメラニアンの線画イラスト" width="800" height="800" loading="lazy"></div></div>
                    <figcaption><span>Shim / shim369</span><span>Japan</span></figcaption>
                </figure>
                <div v-reveal class="certs rv" style="--d:200ms">
                    <h3>Certifications</h3>
                    <ul>
                        <li v-for="cert in certifications" :key="cert.name">{{ cert.name }}<time>{{ cert.date }}</time></li>
                    </ul>
                </div>
            </div>
            <ol class="strengths">
                <li v-for="(item, i) in strengths" :key="item.title" v-reveal class="strength rv"
                    :style="{ '--d': `${i * 100}ms` }" @pointermove="onStrengthMove">
                    <span class="no">{{ String(i + 1).padStart(2, '0') }}</span>
                    <div><h3>{{ item.title }}</h3><p>{{ item.body }}</p></div>
                </li>
            </ol>
        </div>
    </section>

    <!-- DEPTH：スクロール連動の多層パララックス -->
    <section id="depth" ref="depthSec" class="depth" aria-label="Read, Fix, Improve">
        <div class="depth-stage">
            <div v-for="orb in depthOrbs" :key="orb.color" ref="orbs" class="depth-orb"
                :style="{ width: orb.size, height: orb.size, background: orb.color }"></div>
            <div ref="depthBack" class="depth-layer"><span class="depth-word dw-back">Improve</span></div>
            <div class="depth-chips">
                <span v-for="chip in depthChips" :key="chip.label" ref="chips" class="depth-chip"
                    :style="{ left: `${chip.left}%`, top: `${chip.top}%` }">{{ chip.label }}</span>
            </div>
            <div ref="depthMid" class="depth-layer"><span ref="depthWord" class="depth-word dw-mid">{{ depthSteps[depthStep]!.word }}<em class="grad-text">.</em></span></div>
            <div ref="depthFront" class="depth-layer" style="top:24vh"><span class="depth-word dw-front">{{ depthSteps[depthStep]!.sub }}</span></div>
            <div class="depth-progress"><span>0{{ depthStep + 1 }} / 03</span><i ref="depthBar"></i></div>
        </div>
    </section>

    <!-- WORKS -->
    <section id="works" class="works">
        <div ref="worksBg" class="works-bgword" aria-hidden="true">Selected Works — Selected Works —</div>
        <div class="wrap">
            <div class="works-head">
                <div>
                    <p v-reveal class="eyebrow rv">02 &mdash; Selected Works</p>
                    <h2 v-reveal class="section-title rv" style="--d:80ms">Latest<br><em class="grad-text">projects</em></h2>
                </div>
                <NuxtLink v-reveal to="/projects" class="btn rv" style="--d:160ms">すべて見る <span class="arrow">→</span></NuxtLink>
            </div>
            <ul class="works-grid">
                <Project v-for="(project, i) in projects" :key="project.id" :project="project" :index="i" />
            </ul>
        </div>
    </section>

    <!-- SKILLS -->
    <section id="skills" class="skills">
        <div class="wrap">
            <div class="skills-head">
                <div>
                    <p v-reveal class="eyebrow rv">03 &mdash; Skills</p>
                    <h2 v-reveal class="section-title rv" style="--d:80ms">Tech<br><em class="grad-text">stack</em></h2>
                </div>
                <p v-reveal class="rv" style="--d:140ms">右側の年数は実務経験の長さです。これまでの土台に加えて、いまは Python を中心に伸ばしています。</p>
            </div>
            <ul class="skill-list">
                <li v-for="(skill, i) in skills" :key="skill.name" v-reveal class="skill rv" :style="{ '--d': `${(i % 3) * 60}ms` }">
                    <h3>{{ skill.name }}<span v-if="skill.now">now</span></h3>
                    <p>{{ skill.body }}</p>
                    <div class="yr"><time>{{ skill.years }}</time><span class="bar"><i :style="{ '--w': barWidth(skill.months) }"></i></span></div>
                </li>
            </ul>
        </div>
    </section>
</template>
