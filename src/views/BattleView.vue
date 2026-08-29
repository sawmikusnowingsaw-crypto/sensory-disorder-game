<script setup lang="ts">
import ScreenHeader from '../components/ScreenHeader.vue'
import PokerCard from '../components/PokerCard.vue'
import { useGameStore } from '../stores/game'
const game = useGameStore()
</script>

<template>
  <section class="screen battle-screen">
    <ScreenHeader title="外环失控核心" subtitle="旧工业带 · 区域 10" />
    <div class="boss-sigil" aria-label="抽象污染核心"><i></i><span>◇</span></div>
    <div class="danger-panel">
      <div><span>污染</span><b>{{ game.state.pollution }} / 12</b></div>
      <progress :value="game.state.pollution" max="12"></progress>
      <p>连续两回合打出相同牌型，第二回合污染潮 +3</p>
    </div>
    <div class="hand">
      <PokerCard v-for="card in game.hand" :key="card.id" :card="card" :selected="game.state.selectedCards.some(c => c.id === card.id)" @select="game.toggleCard" />
    </div>
    <p class="selection">已选 {{ game.state.selectedCards.length }} / 5</p>
    <div class="battle-actions">
      <button @click="game.resolveAction('clean')">净化</button>
      <button @click="game.resolveAction('stabilize')">稳定</button>
      <button @click="game.resolveAction('discard')">弃牌</button>
    </div>
  </section>
</template>
