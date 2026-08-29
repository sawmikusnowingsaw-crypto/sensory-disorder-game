<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import ScreenHeader from '../components/ScreenHeader.vue'
import { locations } from '../data/locations'
const router = useRouter()
const current = ref(0)
const move = (direction: number) => current.value = (current.value + direction + locations.length) % locations.length
</script>

<template>
  <section class="screen content-screen">
    <ScreenHeader title="任务大厅" subtitle="行动地点选择" />
    <div class="location-stage">
      <p class="counter">{{ String(current + 1).padStart(2, '0') }} / 10</p>
      <div class="location-orb"><span>{{ locations[current].unlocked ? '✦' : '◇' }}</span></div>
      <p class="eyebrow">LOCATION</p>
      <h2>{{ locations[current].name }}</h2>
      <p class="muted">{{ locations[current].subtitle }}</p>
      <div class="route-dots" aria-label="任务进度"><span v-for="n in 10" :key="n" :class="{ boss: n === 4 || n === 10 }">{{ n === 4 || n === 10 ? '◆' : '•' }}</span></div>
    </div>
    <div class="switcher"><button @click="move(-1)">‹</button><button @click="move(1)">›</button></div>
    <button class="primary-button" :disabled="!locations[current].unlocked" @click="router.push('/battle')">{{ locations[current].unlocked ? '进入行动' : '尚未解锁' }}</button>
  </section>
</template>
