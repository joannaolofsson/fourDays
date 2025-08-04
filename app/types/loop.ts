
export type Loop = {
  id: string
  startDate: string // ISO string
  days: Day[]
  reflection?: Reflection
  number: number // e.g., Loop #3
}

export type Day = {
  date: string // e.g., "2025-07-12"
  dayNumber: 1 | 2 | 3 | 4
  commitments: Commitment[]
  reps: Rep[]
  resistanceNote?: string
}

export type Commitment = {
  id: string
  title: string
  focus: 'movement' | 'water' | 'food' | 'prep' | 'sleep' | 'other'
  targetReps?: number
}

export type Rep = {
  timestamp: string
  note?: string
}

export type Reflection = {
  insights: string
  gratitude: string
  adjustments: string
}
