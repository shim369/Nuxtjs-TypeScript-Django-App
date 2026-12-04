<script setup lang="ts">
// カスタムカーソル。data-cursor="View" などを持つ要素の上で大きくなり、文字を出す
import { lerp, motion, onFrame } from '~/lib/motion';

const dot = ref<HTMLElement | null>(null);
const ring = ref<HTMLElement | null>(null);
const big = ref(false);
const label = ref('View');
const { isOpen } = useExplorer();

let stop: (() => void) | undefined;

const onOver = (e: PointerEvent) => {
    const target = e.target as Element | null;
    const t = target?.closest<HTMLElement>('[data-cursor]');
    if (t) {
        label.value = t.dataset.cursor || '';
        big.value = true;
    } else if (isOpen.value && target?.closest('#exViewport')) {
        label.value = 'Drag';
        big.value = true;
    } else {
        big.value = false;
    }
};

onMounted(() => {
    const c = { x: innerWidth / 2, y: innerHeight / 2 };
    stop = onFrame(() => {
        if (motion.touch || !dot.value || !ring.value) return;
        const m = motion.mouse;
        c.x = lerp(c.x, m.px, 0.18);
        c.y = lerp(c.y, m.py, 0.18);
        dot.value.style.transform = `translate3d(${m.px}px,${m.py}px,0)`;
        ring.value.style.transform = `translate3d(${c.x}px,${c.y}px,0)`;
    });
    document.addEventListener('pointerover', onOver);
});

onBeforeUnmount(() => {
    stop?.();
    document.removeEventListener('pointerover', onOver);
});

// ページ移動でリンクが消えても大きいままにならないように
const route = useRoute();
watch(() => route.fullPath, () => { big.value = false; });
</script>

<template>
    <div :class="['cursor', { big }]" aria-hidden="true">
        <div ref="ring" class="ring"><span>{{ label }}</span></div>
        <div ref="dot" class="dot"></div>
    </div>
</template>
