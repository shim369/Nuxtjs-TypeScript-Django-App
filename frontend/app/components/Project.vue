<script setup lang="ts">
import type { Project } from '~/data/projects';

const props = defineProps<{
    project: Project;
    index: number;
}>();

const no = computed(() => String(props.index + 1).padStart(2, '0'));
</script>

<template>
    <li v-reveal class="work rv" :style="{ '--d': `${(props.index % 2) * 120}ms` }">
        <NuxtLink :to="`/projects/${props.project.id}`" :aria-label="`${props.project.title} の詳細を見る`" data-cursor="View">
            <div class="thumb">
                <span class="chip">{{ props.project.skill }}</span>
                <div v-speed="props.index % 2 ? -0.08 : 0.08" class="thumb-in"><ProjectCover :project="props.project" :index="props.index" /></div>
            </div>
            <div class="work-body">
                <div>
                    <h3>{{ props.project.title }}</h3>
                    <p>{{ props.project.description }}</p>
                    <div class="links"><span v-if="props.project.demo">Live ↗</span><span v-if="props.project.github">GitHub ↗</span></div>
                </div>
                <span class="idx">{{ no }}</span>
            </div>
        </NuxtLink>
    </li>
</template>
