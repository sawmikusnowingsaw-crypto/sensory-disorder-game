<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import ScreenHeader from '../components/ScreenHeader.vue'
import { useGameStore } from '../stores/game'
import { saveSlot, loadSlot } from '../services/save'
const router = useRouter()
const game = useGameStore()
const message = ref('')
const save = async () => { await saveSlot(1, { schemaVersion: 1, updatedAt: new Date().toISOString(), chapter: 1, location: 1, gold: game.state.gold, deck: [...game.hand] }); message.value = '已保存至槽位 01' }
const load = async () => { const data = await loadSlot(1); message.value = data ? `读取成功：第 ${data.chapter} 章` : '槽位 01 暂无存档' }
</script>

<template>
  <section class="screen content-screen dorm-screen">
    <ScreenHeader title="宿舍" subtitle="私人记录与系统" />
    <div class="dorm-grid"><button><i>◇</i><b>主线回顾</b><small>25个自动事件</small></button><button><i>▱</i><b>CG鉴赏</b><small>解锁记录</small></button><button @click="game.settings.music = !game.settings.music; game.persistSettings()"><i>♫</i><b>音乐设置</b><small>{{ game.settings.music ? '已开启' : '已关闭' }}</small></button><button @click="save"><i>↓</i><b>保存游戏</b><small>槽位 01</small></button><button @click="load"><i>↑</i><b>读取存档</b><small>槽位 01</small></button><button @click="router.push('/')"><i>⌂</i><b>回到主界面</b><small>当前进度需先保存</small></button></div>
    <p v-if="message" class="toast">{{ message }}</p>
  </section>
</template>
