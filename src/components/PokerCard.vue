<script setup lang="ts">
import type { PlayingCard } from '../types/game'
const props = defineProps<{ card: PlayingCard; selected?: boolean }>()
defineEmits<{ select: [PlayingCard] }>()
const suitMap = { spade: '♠', heart: '♥', club: '♣', diamond: '♦' }
</script>

<template>
  <button class="poker-card" :class="[{ selected }, card.suit]" @click="$emit('select', props.card)">
    <b>{{ card.rank }}</b><span>{{ suitMap[card.suit] }}</span>
  </button>
</template>
