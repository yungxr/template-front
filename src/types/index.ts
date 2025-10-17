export interface Server {
  id: number
  name: string
  ip: string
  online: boolean
  players: number
  maxPlayers: number
  map: string
  ping: number
  rating: number
}

export interface PromotionPlan {
  name: string
  price: string
  color: string
  textColor: string
  description: string
}

export interface StatItem {
  number: string
  label: string
  icon?: string
}