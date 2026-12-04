<script setup lang="ts">
const { projects } = await useProjects();
// 絞り込みボタン。データに出てくる順で重複なし
const skills = computed(() => [...new Set(projects.value.map((p) => p.skill))]);

const query = ref('');
const appliedQuery = ref('');
const selectedSkills = ref<string[]>([]);

function performSearch() {
    appliedQuery.value = query.value.trim().toLowerCase();
}

function toggleSkill(skill: string) {
    const index = selectedSkills.value.indexOf(skill);
    if (index === -1) {
        selectedSkills.value.push(skill);
    } else {
        selectedSkills.value.splice(index, 1);
    }
}

function clearSkills() {
    selectedSkills.value = [];
}

// 検索ボックスを空にしたら（× ボタンを含む）すぐ全件に戻す
watch(query, (value) => {
    if (!value.trim()) appliedQuery.value = '';
});

const filtered = computed(() => projects.value.filter((p) =>
    p.title.toLowerCase().includes(appliedQuery.value)
    && (selectedSkills.value.length === 0 || selectedSkills.value.includes(p.skill))
));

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
                        <button v-for="skill in skills" :key="skill" type="button" class="tag"
                            :aria-pressed="selectedSkills.includes(skill)" @click="toggleSkill(skill)">{{ skill }}</button>
                    </div>
                </div>
            </div>

            <p class="count" aria-live="polite">{{ filtered.length }} projects</p>
            <ul class="works-grid list-grid">
                <li v-if="!filtered.length" class="empty">該当するプロジェクトはありません</li>
                <Project v-for="(project, i) in filtered" :key="project.id" :project="project" :index="i" />
            </ul>
        </div>
    </section>
</template>
