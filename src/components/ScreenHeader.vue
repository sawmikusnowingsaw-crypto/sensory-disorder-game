<script setup lang="ts">
import { useRouter } from 'vue-router'
defineProps<{ title: string; subtitle?: string }>()
const router = useRouter()
</script>

<template>
  <header class="screen-header">
    <button class="icon-button" aria-label="返回" @click="router.back()">‹</button>
    <div>
      <p class="eyebrow">WHITE TOWER · INTERNAL</p>
      <h1>{{ title }}</h1>
      <p v-if="subtitle" class="muted">{{ subtitle }}</p>
    </div>
    <span class="star-mark">✦</span>
  </header>
</template>
