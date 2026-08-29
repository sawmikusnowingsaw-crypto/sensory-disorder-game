<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import ScreenHeader from '../components/ScreenHeader.vue'
import { characters } from '../data/characters'
import type { SentinelGrade } from '../types/game'
const router = useRouter()
const grade = ref<SentinelGrade>('S')
const list = computed(() => characters.filter(item => item.grade === grade.value))
</script>

<template>
  <section class="screen content-screen">
    <ScreenHeader title="档案室" subtitle="哨兵个人档案" />
    <nav class="grade-tabs"><button v-for="item in ['S','A','B','C']" :key="item" :class="{ active: grade === item }" @click="grade = item as SentinelGrade">{{ item }}</button></nav>
    <div class="stack-list"><button v-for="person in list" :key="person.id" class="archive-row" @click="router.push(`/archive/${person.id}`)"><span class="avatar-mini">{{ person.name.slice(0, 1) }}</span><span><b>{{ person.name }}</b><small>{{ person.grade }}级 · {{ person.role }}</small></span><i>›</i></button><p v-if="!list.length" class="empty-state">该分级档案将在后续数据中补充</p></div>
  </section>
</template>
