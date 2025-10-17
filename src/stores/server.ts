import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { Server, PromotionPlan, StatItem } from '@/types'

export const useServerStore = defineStore('server', () => {
  const servers = ref<Server[]>([
    {
      id: 1,
      name: 'Dust2 Only | Fun',
      ip: '94.156.165.42:27015',
      online: true,
      players: 64,
      maxPlayers: 64,
      map: 'Dust2',
      ping: 100,
      rating: 4.5
    },
    {
      id: 2,
      name: 'AWP | Only Headshot',
      ip: '185.162.123.45:27015',
      online: true,
      players: 48,
      maxPlayers: 64,
      map: 'Aim_map',
      ping: 56,
      rating: 4
    },
    {
      id: 3,
      name: 'Zombie Plague | Mod',
      ip: '213.189.204.36:27015',
      online: true,
      players: 32,
      maxPlayers: 48,
      map: 'zm_biohazard',
      ping: 78,
      rating: 5
    }
  ])

  const promotionPlans = ref<PromotionPlan[]>([
    {
      name: 'Базовый',
      price: '$9.99/мес',
      color: 'border-cs-orange',
      textColor: 'text-cs-orange',
      description: 'Топ-10 на 7 дней, баннер 300x100'
    },
    {
      name: 'Продвинутый',
      price: '$19.99/мес',
      color: 'border-green-500',
      textColor: 'text-green-500',
      description: 'Топ-5 на 14 дней, приоритетный баннер'
    },
    {
      name: 'Профессиональный',
      price: '$34.99/мес',
      color: 'border-yellow-500',
      textColor: 'text-yellow-500',
      description: 'Топ-3 на 30 дней, все виды рекламы'
    }
  ])

  const popularServers = computed(() => 
    servers.value.filter(server => server.online).slice(0, 3)
  )

  const totalPlayers = computed(() =>
    servers.value.reduce((sum, server) => sum + server.players, 0)
  )

  function addServer(server: Omit<Server, 'id'>) {
    const newId = Math.max(...servers.value.map(s => s.id)) + 1
    servers.value.push({ ...server, id: newId })
  }

  function connectToServer(serverId: number) {
    const server = servers.value.find(s => s.id === serverId)
    if (server && server.online) {
      console.log(`Подключаемся к серверу: ${server.name}`)
    }
  }

  return {
    servers,
    promotionPlans,
    popularServers,
    totalPlayers,
    addServer,
    connectToServer
  }
})