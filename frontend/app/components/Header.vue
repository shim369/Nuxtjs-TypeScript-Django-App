<script setup lang="ts">
const route = useRoute();
const year = new Date().getFullYear();
const scrolled = ref(false);
const section = ref<'home' | 'projects' | 'skills'>('home');
const exploreBtn = ref<HTMLButtonElement | null>(null);
const { open } = useExplorer();

const links = [
    { key: 'home', to: '/', label: 'Home' },
    { key: 'projects', to: '/projects', label: 'Projects' },
    { key: 'skills', to: '/#skills', label: 'Skills' },
];

const activeKey = computed(() => {
    if (route.path.startsWith('/projects')) return 'projects';
    if (route.path === '/') return section.value;
    return '';
});

const onScroll = () => {
    scrolled.value = window.scrollY > 24;
    const y = window.scrollY + window.innerHeight * 0.35;
    const skills = document.getElementById('skills');
    const works = document.getElementById('works');
    section.value = skills && y >= skills.offsetTop ? 'skills' : works && y >= works.offsetTop ? 'projects' : 'home';
};

onMounted(() => {
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
});

onBeforeUnmount(() => {
    window.removeEventListener('scroll', onScroll);
});

watch(() => route.fullPath, () => nextTick(onScroll));
</script>

<template>
    <header id="header" :class="{ scrolled }">
        <NuxtLink to="/" class="logo" aria-label="トップへ"><b>Shinpei Ohtani</b><small>&copy; {{ year }}</small></NuxtLink>
        <nav class="pc-nav" aria-label="メインナビゲーション">
            <NuxtLink v-for="link in links" :key="link.key" :to="link.to"
                :class="{ active: activeKey === link.key }">{{ link.label }}</NuxtLink>
            <div class="head-actions">
                <button ref="exploreBtn" type="button" class="explore-btn" aria-haspopup="dialog" aria-controls="explorer"
                    @click="open(exploreBtn)"><span class="orb"></span>Explore</button>
                <a href="https://github.com/shim369" target="_blank" rel="noopener noreferrer" class="btn gh-btn">GitHub <span class="arrow">↗</span></a>
            </div>
        </nav>
    </header>
</template>
