<script setup lang="ts">
// 探索型ナビゲーション：ドラッグで歩き回れるサイトマップ
import type { Project } from '~/data/projects';
import { certifications, skills } from '~/data/skills';
import { clamp, lerp, motion, onFrame } from '~/lib/motion';

interface Hub {
    id: string; x: number; y: number;
    title: string; em: string; no: string; target: string; a: string; b: string;
}
type Action = { target: string } | { to: string } | { href: string };
type Node =
    | ({ type: 'hub'; key: string } & Hub)
    | { type: 'card'; key: string; parent: string; x: number; y: number; project: Project; index: number }
    | ({ type: 'tag'; key: string; parent: string; x: number; y: number; label: string } & Action)
    | { type: 'note'; key: string; parent: string; x: number; y: number; title: string; text: string; target: string };

const W = 3000, H = 2000, MM = 180 / W;

const route = useRoute();
const { isOpen, origin, close } = useExplorer();
const { projects } = await useProjects('newest');

const hubs: Hub[] = [
    { id: 'h-home', x: 1500, y: 1000, title: 'Ho', em: 'me', no: '00 — Top', target: '#top', a: '#6d3cff', b: '#ff3d8b' },
    { id: 'h-about', x: 900, y: 620, title: 'Ab', em: 'out', no: '01 — About', target: '#about', a: '#ff3d8b', b: '#ff7a2f' },
    { id: 'h-works', x: 2150, y: 640, title: 'Wo', em: 'rks', no: '02 — Selected Works', target: '#works', a: '#6d3cff', b: '#ff7a2f' },
    { id: 'h-skills', x: 2050, y: 1450, title: 'Sk', em: 'ills', no: '03 — Tech stack', target: '#skills', a: '#ff7a2f', b: '#ff3d8b' },
    { id: 'h-links', x: 850, y: 1420, title: 'Li', em: 'nks', no: '04 — Elsewhere', target: '#top', a: '#ff3d8b', b: '#6d3cff' },
];
const hubById = Object.fromEntries(hubs.map((h) => [h.id, h])) as Record<string, Hub>;
const workPos = [[2500, 330], [2650, 760], [2350, 1000], [1800, 300], [2620, 1130]] as const;
const skillPos = [[1720, 1680], [2300, 1760], [2520, 1520], [1640, 1330], [2420, 1300], [1950, 1820], [2720, 1720], [1790, 1530]] as const;

const nodes = computed<Node[]>(() => {
    const list: Node[] = hubs.map((h) => ({ type: 'hub', key: h.id, ...h }));
    projects.value.slice(0, workPos.length).forEach((project, i) => {
        const [x, y] = workPos[i]!;
        list.push({ type: 'card', key: `w-${project.id}`, parent: 'h-works', x, y, project, index: i });
    });
    list.push({ type: 'tag', key: 'all-projects', parent: 'h-works', x: 1880, y: 880, label: 'All projects →', to: '/projects' });
    skills.slice(0, skillPos.length).forEach((s, i) => {
        const [x, y] = skillPos[i]!;
        list.push({ type: 'tag', key: `s-${s.name}`, parent: 'h-skills', x, y, label: `${s.name} · ${s.years}`, target: '#skills' });
    });
    list.push(
        { type: 'note', key: 'n1', parent: 'h-about', x: 520, y: 330, title: '01 / LANGUAGES', text: 'Java、C#、JavaScript、PHP、Perl を実務で。いまは Python に注力。', target: '#about' },
        { type: 'note', key: 'n2', parent: 'h-about', x: 1250, y: 300, title: '02 / READ & FIX', text: '仕様書だけに頼らず、既存コードと実際の動作から問題を解決。', target: '#about' },
        { type: 'note', key: 'n3', parent: 'h-about', x: 420, y: 820, title: '03 / IMPROVE', text: 'Webサイト調査ツールで手作業を 4.4 倍以上に効率化。', target: '#about' },
    );
    const certPos = [[1160, 860], [700, 1020]] as const;
    certifications.slice(0, certPos.length).forEach((c, i) => {
        const [x, y] = certPos[i]!;
        list.push({ type: 'tag', key: `c-${i}`, parent: 'h-about', x, y, label: `${c.short} · ${c.date}`, target: '#about' });
    });
    list.push(
        { type: 'tag', key: 'gh', parent: 'h-links', x: 520, y: 1650, label: 'GitHub ↗', href: 'https://github.com/shim369' },
        { type: 'tag', key: 'blog', parent: 'h-links', x: 1120, y: 1700, label: 'Tech Blog ↗', href: 'https://astro-microcms-blogs.vercel.app/' },
        { type: 'tag', key: 'role', parent: 'h-home', x: 1500, y: 1250, label: 'Web Engineer / System Engineer', target: '#top' },
    );
    return list;
});

// 接続線（ゆるい曲線）
const curve = (x1: number, y1: number, x2: number, y2: number) => {
    const mx = (x1 + x2) / 2 + (y2 - y1) * 0.18, my = (y1 + y2) / 2 - (x2 - x1) * 0.18;
    return `M${x1},${y1} Q${mx},${my} ${x2},${y2}`;
};
const paths = computed(() => {
    const o = hubs[0]!;
    const out = hubs.slice(1).map((h) => curve(o.x, o.y, h.x, h.y));
    nodes.value.forEach((n) => {
        if (n.type === 'hub') return;
        const h = hubById[n.parent]!;
        out.push(curve(h.x, h.y, n.x, n.y));
    });
    return out;
});

/* ---------- 移動 ---------- */
const viewport = ref<HTMLElement | null>(null);
const world = ref<HTMLElement | null>(null);
const mmVp = ref<HTMLElement | null>(null);
const closeBtn = ref<HTMLButtonElement | null>(null);
const coords = ref('X 0000 / Y 0000');
const dragging = ref(false);
const ex = { x: 0, y: 0, tx: 0, ty: 0, vx: 0, vy: 0, moved: 0, lastX: 0, lastY: 0, pointerId: -1 };

const centerOn = (x: number, y: number, instant = false) => {
    ex.tx = innerWidth / 2 - x;
    ex.ty = innerHeight / 2 - y;
    if (instant) { ex.x = ex.tx; ex.y = ex.ty; }
};
const bound = () => {
    ex.tx = clamp(ex.tx, innerWidth - W - 200, 200);
    ex.ty = clamp(ex.ty, innerHeight - H - 200, 200);
};

function step() {
    if (!isOpen.value || !world.value) return;
    if (!dragging.value) { ex.tx += ex.vx; ex.ty += ex.vy; ex.vx *= 0.92; ex.vy *= 0.92; }
    bound();
    const k = dragging.value ? 0.35 : 0.1;
    ex.x = lerp(ex.x, ex.tx, k);
    ex.y = lerp(ex.y, ex.ty, k);
    // マウス位置に応じたわずかな視差
    const px = motion.mouse.sx * -30, py = motion.mouse.sy * -30;
    world.value.style.transform = `translate3d(${(ex.x + px).toFixed(1)}px,${(ex.y + py).toFixed(1)}px,0)`;
    if (mmVp.value) mmVp.value.style.cssText = `left:${-ex.x * MM}px;top:${-ex.y * MM}px;width:${innerWidth * MM}px;height:${innerHeight * MM}px`;
    const pad = (v: number) => String(Math.round(v)).padStart(4, '0');
    coords.value = `X ${pad(-ex.x + innerWidth / 2)} / Y ${pad(-ex.y + innerHeight / 2)}`;
}

const onPointerDown = (e: PointerEvent) => {
    dragging.value = true;
    ex.moved = 0; ex.vx = ex.vy = 0;
    ex.lastX = e.clientX; ex.lastY = e.clientY;
    ex.pointerId = e.pointerId;
};
const onPointerMove = (e: PointerEvent) => {
    if (!dragging.value) return;
    const dx = e.clientX - ex.lastX, dy = e.clientY - ex.lastY;
    ex.tx += dx; ex.ty += dy; ex.vx = dx; ex.vy = dy;
    ex.moved += Math.abs(dx) + Math.abs(dy);
    ex.lastX = e.clientX; ex.lastY = e.clientY;
    // ドラッグと判断してから捕捉する（先に捕捉するとリンクのクリックが届かない）
    if (ex.moved > 6 && viewport.value && !viewport.value.hasPointerCapture(e.pointerId)) {
        viewport.value.setPointerCapture(e.pointerId);
    }
};
const endDrag = () => { dragging.value = false; };
// ドラッグした後のクリックは無効にする
const onClickCapture = (e: MouseEvent) => {
    if (ex.moved > 6) { e.preventDefault(); e.stopPropagation(); }
};
const onWheel = (e: WheelEvent) => { ex.tx -= e.deltaX; ex.ty -= e.deltaY; };
const flyTo = (id: string) => { const h = hubById[id]!; centerOn(h.x, h.y); ex.vx = ex.vy = 0; };
const onMinimap = (e: MouseEvent) => {
    const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
    centerOn((e.clientX - r.left) / MM, (e.clientY - r.top) / MM);
};

/* ---------- 開閉 ---------- */
let lastFocus: HTMLElement | null = null;
let navigating = false;

/** セクションへ移動して閉じる。トップページ以外ならトップへ遷移する */
async function go(target: string) {
    navigating = true;
    close();
    if (route.path === '/') {
        const el = document.querySelector<HTMLElement>(target);
        if (el) window.scrollTo({ top: el.offsetTop - (target === '#top' ? 0 : 40), behavior: motion.reduce ? 'auto' : 'smooth' });
    } else {
        await navigateTo(target === '#top' ? '/' : { path: '/', hash: target });
    }
}

const startHub = () => {
    if (route.path.startsWith('/projects')) return 'h-works';
    const y = scrollY + innerHeight / 2;
    const at = (id: string) => { const el = document.getElementById(id); return !!el && y >= el.offsetTop; };
    return at('skills') ? 'h-skills' : at('works') ? 'h-works' : at('about') ? 'h-about' : 'h-home';
};

const onKeydown = (e: KeyboardEvent) => {
    if (!isOpen.value) return;
    if (e.key === 'Escape') { close(); return; }
    const k = ({ ArrowLeft: [80, 0], ArrowRight: [-80, 0], ArrowUp: [0, 80], ArrowDown: [0, -80] } as Record<string, [number, number]>)[e.key];
    if (k) { e.preventDefault(); ex.tx += k[0]; ex.ty += k[1]; }
};

watch(isOpen, (open) => {
    if (open) {
        navigating = false;
        lastFocus = document.activeElement as HTMLElement | null;
        const h = hubById[startHub()]!;
        centerOn(h.x, h.y, true);
        ex.x += 120; ex.y += 80; // 少し流れ込む
        document.documentElement.style.overflow = 'hidden';
        setTimeout(() => closeBtn.value?.focus(), 500);
    } else {
        document.documentElement.style.overflow = '';
        if (!navigating) lastFocus?.focus();
    }
});

// リンクでページを移ったら閉じる
watch(() => route.fullPath, () => {
    if (!isOpen.value) return;
    navigating = true;
    close();
});

let stop: (() => void) | undefined;
onMounted(() => {
    stop = onFrame(step);
    addEventListener('keydown', onKeydown);
    addEventListener('resize', bound);
});
onBeforeUnmount(() => {
    stop?.();
    removeEventListener('keydown', onKeydown);
    removeEventListener('resize', bound);
    document.documentElement.style.overflow = '';
});
</script>

<template>
    <div id="explorer" :class="['explorer', { open: isOpen }]" role="dialog" aria-modal="true" aria-label="サイトを探索"
        :aria-hidden="!isOpen" :style="{ '--ox': `${origin.x}px`, '--oy': `${origin.y}px` }">
        <div class="ex-curtain"></div>
        <div id="exViewport" ref="viewport" :class="['ex-viewport', { dragging }]"
            @pointerdown="onPointerDown" @pointermove="onPointerMove" @pointerup="endDrag" @pointercancel="endDrag"
            @click.capture="onClickCapture" @wheel.prevent="onWheel">
            <div ref="world" class="ex-world">
                <div class="ex-grid"></div>
                <svg class="ex-links" :width="W" :height="H" aria-hidden="true"><path v-for="(d, i) in paths" :key="i" :d="d" /></svg>
                <div v-for="(n, i) in nodes" :key="n.key" :class="['node', n.type]"
                    :style="{ left: `${n.x}px`, top: `${n.y}px`, '--i': i, ...(n.type === 'hub' ? { '--a': n.a, '--b': n.b } : {}) }">
                    <button v-if="n.type === 'hub'" type="button" data-cursor="Go" @click="go(n.target)">
                        <span class="n-in"><span class="n-orb"></span><span class="n-no">{{ n.no }}</span><span class="n-title">{{ n.title }}<em>{{ n.em }}</em></span></span>
                    </button>
                    <NuxtLink v-else-if="n.type === 'card'" :to="`/projects/${n.project.id}`" data-cursor="Open">
                        <span class="n-in" style="display:block">
                            <span class="n-thumb" style="display:block"><ProjectCover :project="n.project" :index="n.index" small /></span>
                            <h4>{{ n.project.title }}</h4>
                            <small>{{ n.project.skill }} — {{ n.project.demo ? 'Live' : 'GitHub' }}</small>
                        </span>
                    </NuxtLink>
                    <template v-else-if="n.type === 'tag'">
                        <a v-if="'href' in n" :href="n.href" target="_blank" rel="noopener noreferrer" data-cursor="Open"><span class="n-in" style="display:block">{{ n.label }}</span></a>
                        <NuxtLink v-else-if="'to' in n" :to="n.to" data-cursor="Open"><span class="n-in" style="display:block">{{ n.label }}</span></NuxtLink>
                        <button v-else type="button" data-cursor="Go" @click="go(n.target)"><span class="n-in" style="display:block">{{ n.label }}</span></button>
                    </template>
                    <button v-else type="button" data-cursor="Go" @click="go(n.target)">
                        <span class="n-in" style="display:block"><b>{{ n.title }}</b>{{ n.text }}</span>
                    </button>
                </div>
            </div>
        </div>
        <div class="ex-ui">
            <div class="ex-top">
                <p class="ex-hint">Drag to explore — Click to jump</p>
                <button ref="closeBtn" type="button" class="ex-close" @click="close()">Close <span aria-hidden="true">✕</span></button>
            </div>
            <div class="ex-jump">
                <button v-for="h in hubs" :key="h.id" type="button" @click="flyTo(h.id)">{{ h.no.split(' — ')[1] }}</button>
            </div>
            <p class="coords">{{ coords }}</p>
            <div class="minimap" aria-hidden="true" @click="onMinimap">
                <i v-for="n in nodes" :key="n.key" :class="{ h: n.type === 'hub' }" :style="{ left: `${n.x * MM}px`, top: `${n.y * MM}px` }"></i>
                <div ref="mmVp" class="vp"></div>
            </div>
        </div>
    </div>
</template>
