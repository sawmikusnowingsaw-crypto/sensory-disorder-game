import { reactive, readonly } from 'vue'
import { starterHand } from '../data/cards'
import type { PlayingCard, Settings } from '../types/game'

const settings = reactive<Settings>({ music: true, sfx: true, volume: 0.6, reducedMotion: false })
const state = reactive({ gold: 870, crystals: 36, pollution: 4, selectedCards: [] as PlayingCard[] })

export function useGameStore() {
  const loadSettings = () => {
    const raw = localStorage.getItem('sensory-disorder-settings')
    if (raw) Object.assign(settings, JSON.parse(raw))
  }
  const persistSettings = () => localStorage.setItem('sensory-disorder-settings', JSON.stringify(settings))
  const toggleCard = (card: PlayingCard) => {
    const found = state.selectedCards.findIndex((item) => item.id === card.id)
    if (found >= 0) state.selectedCards.splice(found, 1)
    else if (state.selectedCards.length < 5) state.selectedCards.push(card)
  }
  const resolveAction = (action: 'clean'|'stabilize'|'discard') => {
    if (!state.selectedCards.length) return
    if (action === 'clean') state.pollution = Math.max(0, state.pollution - state.selectedCards.length)
    if (action === 'stabilize') state.pollution = Math.max(0, state.pollution - 1)
    state.selectedCards.splice(0)
  }
  return { settings, state: readonly(state), hand: starterHand, loadSettings, persistSettings, toggleCard, resolveAction }
}
