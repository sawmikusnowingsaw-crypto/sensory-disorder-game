<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import ScreenHeader from '../components/ScreenHeader.vue'
const router = useRouter()
const applications = ref([
  { id: 1, name: '洛里安', grade: 'B', state: '感官过载', urgency: '较高' },
  { id: 2, name: '匿名档案 17', grade: 'A', state: '听觉失衡', urgency: '一般' },
  { id: 3, name: '匿名档案 42', grade: 'C', state: '触觉迟滞', urgency: '较低' },
])
const reject = (id: number) => applications.value = applications.value.filter(item => item.id !== id)
</script>

<template>
  <section class="screen content-screen">
    <ScreenHeader title="疏导中心" subtitle="待处理申请" />
    <div class="stack-list">
      <article v-for="item in applications" :key="item.id" class="request-card">
        <div class="grade">{{ item.grade }}</div>
        <div><h2>{{ item.name }}</h2><p>{{ item.state }} · 紧急度 {{ item.urgency }}</p></div>
        <div class="card-actions"><button @click="reject(item.id)">拒绝</button><button @click="router.push('/guidance/room')">接受</button></div>
      </article>
      <p v-if="!applications.length" class="empty-state">暂无新的疏导申请</p>
    </div>
  </section>
</template>
