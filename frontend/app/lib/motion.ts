// 画面全体で 1 本だけ回す requestAnimationFrame ループと、共有する状態（スクロール量・マウス位置）。
// ブラウザでだけ動く。onFrame / registerSpeed を最初に呼んだときに開始する。

type FrameCallback = (now: number) => void;

export const lerp = (a: number, b: number, n: number) => a + (b - a) * n;
export const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

export const motion = {
    /** 実際のスクロール量 */
    sy: 0,
    /** なめらかに追従するスクロール量 */
    smooth: 0,
    /** x, y: 画面中央を 0 とした -0.5〜0.5 / sx, sy: それを遅れて追従 / px, py: ピクセル座標 */
    mouse: { x: 0, y: 0, sx: 0, sy: 0, px: 0, py: 0 },
    reduce: false,
    touch: false,
};

const callbacks = new Set<FrameCallback>();
const speedEls = new Map<HTMLElement, { speed: number; cur: number }>();
let started = false;

function updateSpeedEls() {
    const vh = window.innerHeight;
    for (const [el, p] of speedEls) {
        const r = el.getBoundingClientRect();
        const base = r.top + r.height / 2 - p.cur;
        if (base < -vh || base > vh * 2) continue;
        const target = (base - vh / 2) * p.speed * -1;
        p.cur = lerp(p.cur, target, motion.reduce ? 1 : 0.12);
        el.style.transform = `translate3d(0,${p.cur.toFixed(2)}px,0)`;
    }
}

function start() {
    if (started || typeof window === 'undefined') return;
    started = true;
    motion.reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    motion.touch = matchMedia('(hover: none), (pointer: coarse)').matches;
    motion.sy = motion.smooth = window.scrollY;
    motion.mouse.px = window.innerWidth / 2;
    motion.mouse.py = window.innerHeight / 2;

    window.addEventListener('scroll', () => { motion.sy = window.scrollY; }, { passive: true });
    window.addEventListener('pointermove', (e: PointerEvent) => {
        const m = motion.mouse;
        m.x = e.clientX / innerWidth - 0.5;
        m.y = e.clientY / innerHeight - 0.5;
        m.px = e.clientX;
        m.py = e.clientY;
    }, { passive: true });

    const frame = (now: number) => {
        motion.smooth = lerp(motion.smooth, motion.sy, 0.1);
        const m = motion.mouse;
        m.sx = lerp(m.sx, m.x, 0.05);
        m.sy = lerp(m.sy, m.y, 0.05);
        updateSpeedEls();
        callbacks.forEach((cb) => cb(now));
        requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
}

/** 毎フレーム呼ぶ処理を登録する。戻り値は登録解除 */
export function onFrame(cb: FrameCallback) {
    start();
    callbacks.add(cb);
    return () => { callbacks.delete(cb); };
}

/** スクロールに応じて縦にずらす要素（v-speed） */
export function registerSpeed(el: HTMLElement, speed: number) {
    start();
    speedEls.set(el, { speed, cur: 0 });
}

export function unregisterSpeed(el: HTMLElement) {
    speedEls.delete(el);
}
