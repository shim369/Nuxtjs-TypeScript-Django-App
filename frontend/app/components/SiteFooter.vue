<script setup lang="ts">
const year = new Date().getFullYear();
</script>

<template>
    <footer>
        <div class="wrap foot">
            <div><b>Shinpei Ohtani</b><small>Web Engineer / System Engineer</small></div>
            <ul>
                <li><NuxtLink to="/">Home</NuxtLink></li>
                <li><NuxtLink to="/projects">Projects</NuxtLink></li>
                <li><a href="https://github.com/shim369" target="_blank" rel="noopener noreferrer">GitHub ↗</a></li>
                <li><a href="https://astro-microcms-blogs.vercel.app/" target="_blank" rel="noopener noreferrer">Tech Blog ↗</a></li>
            </ul>
        </div>
        <div class="wrap copy"><span>&copy; {{ year }} Shinpei Ohtani</span><span>Nuxt / TypeScript / Django</span></div>
    </footer>
</template>
