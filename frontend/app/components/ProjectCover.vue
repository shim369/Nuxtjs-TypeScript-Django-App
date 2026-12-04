<script setup lang="ts">
// 作品のサムネイル。画像が無ければノイズグラデーションのカバーにタイトルを載せる
import { coverColors, type Project } from '~/data/projects';

const props = withDefaults(defineProps<{
    project: Project;
    index: number;
    /** 探索ナビ用の小さい表示（技術名を出さない） */
    small?: boolean;
}>(), { small: false });

const style = computed(() => {
    const [a, b, c] = coverColors(props.project, props.index);
    return { '--a': a, '--b': b, '--c': c };
});
const label = computed(() => props.project.title.replace(/-/g, ' '));
</script>

<template>
    <img v-if="props.project.image" :src="props.project.image" :alt="`${props.project.title} のスクリーンショット`"
        width="800" height="500" loading="lazy" decoding="async">
    <div v-else class="cover" :style="style">
        <div><small v-if="!props.small">{{ props.project.skill }}</small><b>{{ label }}</b></div>
    </div>
</template>
