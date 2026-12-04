<script setup lang="ts">
const year = new Date().getFullYear();
</script>

<template>
    <footer>
        <div class="glowfoot"></div>
        <div class="wrap">
            <p v-reveal class="foot-big rv">Shinpei<br><em class="grad-text">Ohtani</em></p>
            <div class="foot-row">
                <div>
                    <p style="color:var(--paper);font-size:14px">Web Engineer / System Engineer</p>
                    <p class="mono" style="margin-top:8px">&copy; {{ year }} Shinpei Ohtani</p>
                </div>
                <nav aria-label="フッターナビゲーション">
                    <NuxtLink to="/">Home</NuxtLink>
                    <NuxtLink to="/projects">Projects</NuxtLink>
                    <a href="https://github.com/shim369" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
                    <a href="https://astro-microcms-blogs.vercel.app/" target="_blank" rel="noopener noreferrer">Tech Blog ↗</a>
                </nav>
                <p class="mono">Nuxt / TypeScript / Django</p>
            </div>
        </div>
    </footer>
</template>
