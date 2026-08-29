export type Rank = '2'|'3'|'4'|'5'|'6'|'7'|'8'|'9'|'10'|'J'|'Q'|'K'|'A'
export type Suit = 'spade'|'heart'|'club'|'diamond'
export type SentinelGrade = 'S'|'A'|'B'|'C'

export interface PlayingCard { id: string; rank: Rank; suit: Suit }
export interface Location { id: number; name: string; subtitle: string; unlocked: boolean }
export interface Character { id: string; name: string; grade: SentinelGrade; role: string; relation: number }
export interface Settings { music: boolean; sfx: boolean; volume: number; reducedMotion: boolean }
export interface SaveData {
  schemaVersion: number
  updatedAt: string
  chapter: number
  location: number
  gold: number
  deck: PlayingCard[]
}
