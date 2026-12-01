<script setup lang="ts">
import type { Portfolio } from '@/types/portfolio';
const config = useRuntimeConfig();
const apiUrl = config.public.API_BASE_URL;

const props = withDefaults(defineProps<{
    project: Portfolio;
    index: number;
    featured?: boolean;
}>(), { featured: false });

const no = computed(() => String(props.index + 1).padStart(2, '0'));
const image = computed(() => props.project.big_image || props.project.small_image);
const label = computed(() => props.project.title.replace(/^Python-/, '').replace(/-/g, ' '));
</script>

<template>
    <li v-reveal :class="['work', 'reveal', { featured: props.featured }]" :style="{ '--d': `${(props.index % 3) * 100}ms` }">
        <NuxtLink :to="`/projects/${props.project.id}`" :aria-label="`${props.project.title} の詳細を見る`">
            <div class="thumb">
                <NuxtImg v-if="image" format="webp" :src="`${apiUrl}${image}`"
                    :alt="`${props.project.title} のスクリーンショット`" width="800" height="400" loading="lazy"
                    sizes="(max-width: 800px) 100vw, 800px" />
                <div v-else class="cover"><div><small>{{ props.project.skill_title }}</small><b>{{ label }}</b></div></div>
                <span class="chip">{{ props.project.skill_title }}</span>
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
