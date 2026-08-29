import type { PlayingCard, Rank, Suit } from '../types/game'

const ranks: Rank[] = ['2','3','4','5','6','7','8','9','10','J','Q','K','A']
const suits: Suit[] = ['spade','heart','club','diamond']

export const fullDeck: PlayingCard[] = suits.flatMap((suit) => ranks.map((rank) => ({ id: `${suit}-${rank}`, rank, suit })))
export const starterHand = fullDeck.filter((_, index) => [0, 3, 7, 13, 18, 28, 39, 51].includes(index))
