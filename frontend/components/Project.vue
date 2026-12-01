<script setup lang="ts">
import type { Project } from '~/data/projects';

const props = withDefaults(defineProps<{
    project: Project;
    index: number;
    featured?: boolean;
}>(), { featured: false });

const no = computed(() => String(props.index + 1).padStart(2, '0'));
const label = computed(() => props.project.title.replace(/^Python-/, '').replace(/-/g, ' '));
</script>

<template>
    <li v-reveal :class="['work', 'reveal', { featured: props.featured }]" :style="{ '--d': `${(props.index % 3) * 100}ms` }">
        <NuxtLink :to="`/projects/${props.project.id}`" :aria-label="`${props.project.title} の詳細を見る`">
            <div class="thumb">
                <img v-if="props.project.image" :src="props.project.image"
                    :alt="`${props.project.title} のスクリーンショット`" width="800" height="360" loading="lazy" decoding="async">
                <div v-else class="cover"><div><small>{{ props.project.skill }}</small><b>{{ label }}</b></div></div>
                <span class="chip">{{ props.project.skill }}</span>
                <span class="go">↗</span>
            </div>
            <div class="work-body">
                <div>
                    <h3>{{ props.project.title }}</h3>
                    <p>{{ props.project.description }}</p>
                </div>
                <span class="idx">{{ no }}</span>
            </div>
        </NuxtLink>
    </li>
</template>
