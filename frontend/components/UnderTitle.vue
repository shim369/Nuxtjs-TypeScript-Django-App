<script setup lang="ts">
const props = defineProps<{
    eyebrow: string;
    title: string;
    em?: string;
    lead?: string;
    back?: { to: string; label: string };
}>();
</script>

<template>
    <section class="page-hero">
        <div class="glow"></div><div class="lines"></div>
        <div class="wrap">
            <NuxtLink v-if="props.back" :to="props.back.to" class="back">← {{ props.back.label }}</NuxtLink>
            <p class="eyebrow">{{ props.eyebrow }}</p>
            <h1>{{ props.title }}<template v-if="props.em"><br><em>{{ props.em }}</em></template></h1>
            <p v-if="props.lead" class="lead">{{ props.lead }}</p>
        </div>
    </section>
</template>
