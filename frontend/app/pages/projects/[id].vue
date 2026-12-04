<script setup lang="ts">
const route = useRoute();
const project = await useProject(String(route.params.id));

if (!project.value) {
    throw createError({ statusCode: 404, statusMessage: 'Project not found', fatal: true });
}

useSeoMeta({
    title: () => `${project.value?.title} | Shinpei Ohtani`,
    description: () => project.value?.description ?? ''
});
</script>

<template>
    <template v-if="project">
        <UnderTitle :eyebrow="project.skill" :title="project.title" :lead="project.description"
            :back="{ to: '/projects', label: 'All projects' }" />

        <section class="detail">
            <div class="wrap">
                <figure v-if="project.image" v-reveal class="detail-media rv">
                    <img :src="project.image" :alt="`${project.title} のスクリーンショット`" width="800" height="360" decoding="async">
                </figure>

                <div class="detail-grid">
                    <div v-reveal class="rv">
                        <dl class="spec">
                            <div><dt>Tech</dt><dd>{{ project.skill }}</dd></div>
                            <div v-if="project.frontend"><dt>Frontend</dt><dd>{{ project.frontend }}</dd></div>
                            <div v-if="project.backend"><dt>Backend</dt><dd>{{ project.backend }}</dd></div>
                            <div v-if="project.demo"><dt>URL</dt><dd>{{ project.demo }}</dd></div>
                            <div v-if="project.github"><dt>GitHub</dt><dd>{{ project.github }}</dd></div>
                        </dl>
                    </div>
                    <div v-reveal class="rv" style="--d:100ms">
                        <!-- 本文は管理画面（Summernote）で書いた HTML -->
                        <div v-if="project.content" class="prose" v-html="project.content"></div>
                        <div class="detail-cta">
                            <a v-if="project.demo" :href="project.demo" target="_blank" rel="noopener noreferrer" class="btn btn-solid" data-cursor="Open">Visit site <span class="arrow">↗</span></a>
                            <a v-if="project.github" :href="project.github" target="_blank" rel="noopener noreferrer" :class="['btn', { 'btn-solid': !project.demo }]" data-cursor="Open">GitHub <span class="arrow">↗</span></a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </template>
</template>
