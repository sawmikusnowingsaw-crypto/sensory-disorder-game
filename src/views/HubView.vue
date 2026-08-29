<script setup lang="ts">
import { useRouter } from 'vue-router'
import ResourceBar from '../components/ResourceBar.vue'
const router = useRouter()
const places = [
  { name: '档案室', route: '/archive', pos: 'archive' },
  { name: '宿舍', route: '/dorm', pos: 'dorm' },
  { name: '疏导中心', route: '/guidance', pos: 'guidance' },
  { name: '商店', route: '/shop', pos: 'shop' },
  { name: '任务大厅', route: '/tasks', pos: 'tasks' },
]
</script>

<template>
  <section class="screen hub-screen">
    <header class="hub-top"><div><b>沈雾</b><span>B级向导</span></div><ResourceBar /></header>
    <div class="tower-lines" aria-hidden="true"><span></span><span></span><span></span></div>
    <button v-for="place in places" :key="place.name" class="place" :class="place.pos" @click="router.push(place.route)">
      <i>✦</i><b>{{ place.name }}</b><small>进入</small>
    </button>
    <p class="hub-hint">点击白塔区域进入 · 原画可后续替换</p>
  </section>
</template>
