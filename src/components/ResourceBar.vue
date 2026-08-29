<script setup lang="ts">
import { useGameStore } from '../stores/game'
const game = useGameStore()
</script>

<template>
  <div class="resource-bar" aria-label="资源">
    <span><i class="gem">◆</i>{{ game.state.crystals }}</span>
    <span><i class="coin">✦</i>{{ game.state.gold }}</span>
  </div>
</template>
