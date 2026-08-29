<script setup lang="ts">
import { ref } from 'vue'
import ScreenHeader from '../components/ScreenHeader.vue'
const progress = ref(28)
</script>

<template>
  <section class="screen content-screen">
    <ScreenHeader title="疏导室内" subtitle="单人疏导 · 洛里安" />
    <div class="portrait-placeholder"><span>洛</span><p>人物头像区域</p></div>
    <div class="guidance-status"><span>稳定度</span><b>{{ progress }}%</b><progress :value="progress" max="100"></progress></div>
    <div class="dialogue-panel"><p>呼吸正在放缓，但对方仍警惕周围的声音。</p></div>
    <div class="choice-list">
      <button @click="progress = Math.min(100, progress + 12)">降低环境刺激</button>
      <button @click="progress = Math.min(100, progress + 8)">引导他辨认安全信号</button>
      <button @click="progress = Math.max(0, progress - 5)">直接触碰精神屏障</button>
    </div>
  </section>
</template>
