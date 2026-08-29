<script setup lang="ts">
import { useRouter } from 'vue-router'
const router = useRouter()
</script>

<template>
  <section class="screen title-screen">
    <div class="tower-sigil" aria-hidden="true"><span>✦</span></div>
    <div class="title-copy">
      <p class="eyebrow">SENSORY DISORDER</p>
      <h1>感官失序</h1>
      <p>白塔向导行动记录</p>
    </div>
    <nav class="title-menu">
      <button class="primary-button" @click="router.push('/hub')">进入游戏</button>
      <button class="line-button" @click="router.push('/dorm')">读取存档</button>
      <button class="line-button" disabled>后日谈 · 未解锁</button>
    </nav>
    <p class="version">FRAMEWORK PREVIEW · v0.1</p>
  </section>
</template>
