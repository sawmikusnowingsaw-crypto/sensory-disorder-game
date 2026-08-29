<script setup lang="ts">
import { ref } from 'vue'
import ScreenHeader from '../components/ScreenHeader.vue'
import PokerCard from '../components/PokerCard.vue'
import { fullDeck } from '../data/cards'
const tab = ref<'loot'|'gift'|'card'>('loot')
const mode = ref<'add'|'delete'>('add')
</script>

<template>
  <section class="screen content-screen">
    <ScreenHeader title="商店" subtitle="物资交换处" />
    <nav class="tabs"><button v-for="item in [['loot','战利品'],['gift','礼物'],['card','卡牌']]" :key="item[0]" :class="{ active: tab === item[0] }" @click="tab = item[0] as typeof tab">{{ item[1] }}</button></nav>
    <div v-if="tab === 'loot'" class="shop-panel"><p class="eyebrow">LOOT EXCHANGE</p><h2>出售战利品</h2><div class="loot-row"><span>污染结晶 · 普通</span><b>× 4</b><button>出售 +12</button></div><div class="loot-row"><span>旧式感应元件</span><b>× 1</b><button>出售 +8</button></div></div>
    <div v-else-if="tab === 'gift'" class="shop-panel"><p class="eyebrow">GIFT SHELF</p><h2>今日礼物</h2><div class="gift-slot"><span>礼物 A</span><p>简短文字说明，不依赖具体图标</p><button>购买 · 18</button></div><div class="gift-slot"><span>礼物 B</span><p>每日随机刷新</p><button>购买 · 24</button></div></div>
    <div v-else class="shop-panel">
      <div class="mode-toggle"><button :class="{ active: mode === 'add' }" @click="mode='add'">加入卡牌</button><button :class="{ active: mode === 'delete' }" @click="mode='delete'">删除卡牌</button></div>
      <div class="card-offer"><PokerCard v-for="card in fullDeck.slice(9, 11)" :key="card.id" :card="card" /><span>{{ mode === 'add' ? '每张 5 金币' : '本次删除 8 金币' }}</span></div>
      <p class="muted">标准扑克牌使用 HTML/CSS 生成，不需要制作 52 张图片。</p>
    </div>
  </section>
</template>
