import { defineComponent, type PropType } from 'vue'
import { useServerStore } from '@/stores/server'
import type { Server } from '@/types'

export default defineComponent({
  name: 'ServerCard',
  props: {
    server: {
      type: Object as PropType<Server>,
      required: true
    }
  },
  setup(props) {
    const serverStore = useServerStore()

    const getStarClass = (star: number) => {
      if (star <= Math.floor(props.server.rating)) {
        return 'fas fa-star'
      } else if (star === Math.ceil(props.server.rating) && props.server.rating % 1 !== 0) {
        return 'fas fa-star-half-alt'
      } else {
        return 'far fa-star'
      }
    }

    const handleConnect = () => {
      serverStore.connectToServer(props.server.id)
    }

    return () => (
      <div class="server-card group">
        <div class="p-6">
          <div class="flex justify-between items-start mb-6">
            <div class="flex-1 min-w-0">
              <h3 class="font-heading text-xl font-bold text-white truncate mb-1">
                {props.server.name}
              </h3>
              <p class="text-cs-light/70 text-sm truncate">{props.server.ip}</p>
            </div>
            <div class={`flex items-center px-3 py-1 rounded-full text-xs font-semibold border backdrop-blur-sm ${
              props.server.online 
                ? 'bg-green-500/20 text-green-400 border-green-500/30 glow-green' 
                : 'bg-red-500/20 text-red-400 border-red-500/30'
            }`}>
              <span class={`w-2 h-2 rounded-full mr-2 ${
                props.server.online ? 'bg-green-400 pulse-online' : 'bg-red-400'
              }`}></span>
              {props.server.online ? 'ONLINE' : 'OFFLINE'}
            </div>
          </div>
          
          <div class="grid grid-cols-3 gap-4 mb-6">
            <div class="text-center">
              <div class="text-2xl font-bold text-cs-orange font-heading">
                {props.server.players}/{props.server.maxPlayers}
              </div>
              <div class="text-xs text-cs-light/70 mt-1">Игроки</div>
            </div>
            <div class="text-center">
              <div class="text-lg font-bold text-white truncate" title={props.server.map}>
                {props.server.map}
              </div>
              <div class="text-xs text-cs-light/70 mt-1">Карта</div>
            </div>
            <div class="text-center">
              <div class={`text-lg font-bold font-heading ${
                props.server.ping < 50 ? 'text-green-400' : 
                props.server.ping < 100 ? 'text-yellow-400' : 'text-red-400'
              }`}>
                {props.server.ping}ms
              </div>
              <div class="text-xs text-cs-light/70 mt-1">Пинг</div>
            </div>
          </div>
          
          <div class="flex justify-between items-center">
            <div class="flex items-center space-x-1">
              <div class="flex text-yellow-400 mr-2">
                {[1, 2, 3, 4, 5].map(star => (
                  <i key={star} class={getStarClass(star) + " text-sm"}></i>
                ))}
              </div>
              <span class="text-sm text-cs-light/70">({props.server.rating})</span>
            </div>
            <button 
              class={`px-6 py-2 rounded-xl font-semibold text-sm transition-all duration-300 transform ${
                props.server.online
                  ? 'btn-primary' 
                  : 'bg-gray-600 text-gray-400 cursor-not-allowed'
              }`}
              disabled={!props.server.online}
              onClick={handleConnect}
            >
              <i class="fas fa-plug mr-2"></i>
              Подключиться
            </button>
          </div>
        </div>
      </div>
    )
  }
})