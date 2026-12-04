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
        <div class="lines"></div>
        <div class="wrap">
            <NuxtLink v-if="props.back" v-reveal :to="props.back.to" class="back rv">← {{ props.back.label }}</NuxtLink>
            <p v-reveal class="eyebrow rv">{{ props.eyebrow }}</p>
            <h1 v-reveal class="rv" style="--d:100ms">{{ props.title }}<template v-if="props.em"><br><em class="grad-text">{{ props.em }}</em></template></h1>
            <p v-if="props.lead" v-reveal class="lead rv" style="--d:200ms">{{ props.lead }}</p>
        </div>
    </section>
</template>
