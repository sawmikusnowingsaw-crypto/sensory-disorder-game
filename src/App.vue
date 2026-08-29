<script setup lang="ts">
import { RouterView } from 'vue-router'
import { useGameStore } from './stores/game'

const game = useGameStore()
game.loadSettings()
</script>

<template>
  <main class="game-shell" :class="{ 'reduced-motion': game.settings.reducedMotion }">
    <RouterView />
  </main>
</template>
