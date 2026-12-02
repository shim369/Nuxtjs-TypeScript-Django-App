<script setup lang="ts">
const route = useRoute();
const year = new Date().getFullYear();
const isOpen = ref(false);
const scrolled = ref(false);
const onSkills = ref(false);

const links = [
    { key: 'home', to: '/', label: 'Home' },
    { key: 'projects', to: '/projects', label: 'Projects' },
    { key: 'skills', to: '/#skills', label: 'Skills' },
];

const activeKey = computed(() => {
    if (route.path.startsWith('/projects')) return 'projects';
    if (route.path === '/') return onSkills.value ? 'skills' : 'home';
    return '';
});

const setMenu = (open: boolean) => {
    isOpen.value = open;
    document.documentElement.style.overflow = open ? 'hidden' : '';
};

const onScroll = () => {
    scrolled.value = window.scrollY > 24;
    const skills = document.getElementById('skills');
    onSkills.value = !!skills && skills.offsetTop <= window.scrollY + window.innerHeight * 0.35;
};

const onKeydown = (e: KeyboardEvent) => {
    if (e.key === 'Escape') setMenu(false);
};

onMounted(() => {
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('keydown', onKeydown);
});

onBeforeUnmount(() => {
    window.removeEventListener('scroll', onScroll);
    document.removeEventListener('keydown', onKeydown);
    setMenu(false);
});

watch(() => route.fullPath, () => {
    setMenu(false);
    nextTick(onScroll);
});
</script>

<template>
    <header :class="{ scrolled, 'menu-open': isOpen }">
        <NuxtLink to="/" class="logo" aria-label="トップへ"><b>Shinpei Ohtani</b><small>&copy; {{ year }}</small></NuxtLink>

        <nav class="pc-nav" aria-label="メインナビゲーション">
            <NuxtLink v-for="link in links" :key="link.key" :to="link.to"
                :class="{ active: activeKey === link.key }">{{ link.label }}</NuxtLink>
            <a href="https://github.com/shim369" target="_blank" rel="noopener noreferrer" class="btn btn-ghost">GitHub <span class="arrow">↗</span></a>
        </nav>

        <button :class="['burger', { open: isOpen }]" type="button" aria-label="メニュー" :aria-expanded="isOpen"
            @click="setMenu(!isOpen)"><span></span><span></span><span></span></button>

        <nav :class="['sp-nav', { open: isOpen }]" aria-label="モバイルナビゲーション">
            <NuxtLink v-for="link in links" :key="link.key" :to="link.to" @click="setMenu(false)">{{ link.label }}</NuxtLink>
        </nav>
    </header>
</template>
