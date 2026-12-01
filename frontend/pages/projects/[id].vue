<script setup lang="ts">
import axios from 'axios';
import type { Portfolio } from '@/types/portfolio';
import { useRoute } from 'vue-router';

const config = useRuntimeConfig();
const apiUrl = config.public.API_BASE_URL;
const route = useRoute();

const project = ref<Portfolio | null>(null);
const failed = ref(false);

useSeoMeta({
    title: () => project.value ? `${project.value.title} | Shinpei Ohtani` : 'Project | Shinpei Ohtani',
    description: () => project.value?.description ?? ''
});

onMounted(async () => {
    try {
        const response = await axios.get<Portfolio>(`${apiUrl}/api/v1/projects/${route.params.id}/`);
        project.value = response.data;
    } catch (error) {
        failed.value = true;
        console.error('Error fetching project:', error);
    }
});
</script>

<template>
    <template v-if="project">
        <UnderTitle :eyebrow="project.skill_title || 'Project'" :title="project.title" :lead="project.description"
            :back="{ to: '/projects', label: 'All projects' }" />

        <section class="detail">
            <div class="wrap">
                <figure v-if="project.big_image" v-reveal class="detail-media reveal">
                    <NuxtImg format="webp" :src="`${apiUrl}${project.big_image}`" :alt="`${project.title} のスクリーンショット`"
                        width="1360" height="680" sizes="(max-width: 1360px) 100vw, 1360px" />
                </figure>

                <div class="detail-grid">
                    <div v-reveal class="reveal">
                        <dl class="spec">
                            <div v-if="project.skill_title"><dt>Tech</dt><dd>{{ project.skill_title }}</dd></div>
                            <div v-if="project.frontend"><dt>Frontend</dt><dd>{{ project.frontend }}</dd></div>
                            <div v-if="project.backend"><dt>Backend</dt><dd>{{ project.backend }}</dd></div>
                        </dl>
                        <div class="detail-cta">
                            <a v-if="project.demo_link" :href="project.demo_link" target="_blank" rel="noopener noreferrer" class="btn btn-solid">Visit site <span class="arrow">↗</span></a>
                            <a v-if="project.github_repo" :href="project.github_repo" target="_blank" rel="noopener noreferrer" class="btn btn-ghost">GitHub <span class="arrow">↗</span></a>
                        </div>
                    </div>
                    <div v-reveal class="prose reveal" style="--d:100ms" v-html="project.content"></div>
                </div>
            </div>
        </section>
    </template>

    <template v-else>
        <UnderTitle eyebrow="Project" :title="failed ? 'Not found' : 'Loading'" :back="{ to: '/projects', label: 'All projects' }" />
        <section class="detail">
            <div class="wrap">
                <p v-if="failed" class="empty">プロジェクトを読み込めませんでした</p>
                <p v-else class="empty loading" aria-label="読み込み中">Loading project…</p>
            </div>
        </section>
    </template>
</template>
