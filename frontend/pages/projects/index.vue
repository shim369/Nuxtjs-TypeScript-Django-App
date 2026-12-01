<script setup lang="ts">
import axios from 'axios';
import type { Portfolio, Skill } from '@/types/portfolio';

const config = useRuntimeConfig();
const apiUrl = config.public.API_BASE_URL;

const query = ref('');
const queryRef = ref('');
const projectsSkills = ref<Skill[]>([]);
const selectedSkills = ref<number[]>([]);
const selectedSkillsRef = computed(() => selectedSkills.value.join(','));
const projects = ref<Portfolio[]>([]);
const loading = ref(true);

function performSearch() {
    queryRef.value = query.value.trim();
}

function toggleSkill(id: number) {
    const index = selectedSkills.value.indexOf(id);
    if (index === -1) {
        selectedSkills.value.push(id);
    } else {
        selectedSkills.value.splice(index, 1);
    }
}

function clearSkills() {
    selectedSkills.value = [];
}

const fetchProjectsSkills = async () => {
    try {
        const response = await axios.get<Skill[]>(`${apiUrl}/api/v1/projects/skills/`);
        projectsSkills.value = response.data;
    } catch (error) {
        console.error('Error fetching skills:', error);
    }
};

watchEffect(async () => {
    const params = { query: queryRef.value, skills: selectedSkillsRef.value };
    loading.value = true;
    try {
        const response = await axios.get<Portfolio[]>(`${apiUrl}/api/v1/projects/`, { params });
        projects.value = response.data;
    } catch (error) {
        console.error('Error fetching projects:', error);
    } finally {
        loading.value = false;
    }
});

onMounted(fetchProjectsSkills);

useSeoMeta({
    title: 'Projects | Shinpei Ohtani',
    description: 'Shinpei Ohtani の制作物一覧。キーワードと技術で絞り込めます。'
});
</script>

<template>
    <UnderTitle eyebrow="Projects" title="All" em="projects"
        lead="これまでに制作したWebサイト・アプリケーションの一覧です。キーワードや技術で絞り込めます。" />

    <section class="list-section">
        <div class="wrap">
            <div class="filter">
                <form role="search" @submit.prevent="performSearch">
                    <p class="filter-label">Search</p>
                    <div class="search">
                        <input v-model="query" type="search" name="search" placeholder="Find project" aria-label="プロジェクトを検索">
                        <button type="submit" aria-label="検索ボタン">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" aria-hidden="true">
                                <path stroke-linecap="round" stroke-linejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
                            </svg>
                        </button>
                    </div>
                </form>
                <div>
                    <p class="filter-label">Filter by skill</p>
                    <div class="tags">
                        <button type="button" class="tag" :aria-pressed="selectedSkills.length === 0" @click="clearSkills">All</button>
                        <button v-for="skill in projectsSkills" :key="skill.id" type="button" class="tag"
                            :aria-pressed="selectedSkills.includes(skill.id)" @click="toggleSkill(skill.id)">{{ skill.title }}</button>
                    </div>
                </div>
            </div>

            <p class="count" aria-live="polite">{{ loading ? 'Loading…' : `${projects.length} projects` }}</p>
            <ul class="works-grid">
                <li v-if="!loading && !projects.length" class="empty">該当するプロジェクトはありません</li>
                <Project v-for="(project, i) in projects" :key="project.id" :project="project" :index="i" />
            </ul>
        </div>
    </section>
</template>
