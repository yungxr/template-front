import { defineComponent } from 'vue'
import { useServerStore } from '@/stores/server'
import ServerCard from './ServerCard.tsx'

export default defineComponent({
  name: 'ServerList',
  setup() {
    const serverStore = useServerStore()

    const handleShowAll = () => {
      console.log('Показать все серверы')
    }

    return () => (
      <section class="py-20 bg-cs-dark">
        <div class="container mx-auto px-4">
          <div class="text-center mb-16">
            <h2 class="font-heading text-4xl md:text-5xl font-bold mb-4">
              <span class="bg-gradient-to-r from-white to-cs-light bg-clip-text text-transparent">
                Популярные
              </span>
              <span class="text-cs-orange"> серверы</span>
            </h2>
            <p class="text-xl text-cs-light/80 max-w-2xl mx-auto">
              Топ серверов по онлайн игрокам. Присоединяйтесь к лучшим игровым сообществам
            </p>
          </div>
          
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {serverStore.popularServers.map(server => (
              <ServerCard key={server.id} server={server} />
            ))}
          </div>
          
          <div class="text-center">
            <button class="btn-outline text-lg" onClick={handleShowAll}>
              <i class="fas fa-list mr-3"></i>
              Показать все серверы
            </button>
          </div>
        </div>
      </section>
    )
  }
})