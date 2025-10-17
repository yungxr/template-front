import { defineComponent } from 'vue'
import { useServerStore } from '@/stores/server'

export default defineComponent({
  name: 'Promotion',
  setup() {
    const serverStore = useServerStore()

    const features = [
      {
        icon: 'fas fa-chart-line',
        title: 'Топ позиции',
        description: 'Закрепите свой сервер в верхних позициях рейтинга'
      },
      {
        icon: 'fas fa-eye',
        title: 'Приоритетный показ',
        description: 'Ваш сервер будет выделяться среди других'
      },
      {
        icon: 'fas fa-chart-bar',
        title: 'Детальная аналитика',
        description: 'Полная статистика посещений и активности'
      },
      {
        icon: 'fas fa-bullhorn',
        title: 'Рекламные кампании',
        description: 'Таргетированная реклама в социальных сетях'
      }
    ]

    const handleLearnMore = () => {
      console.log('Узнать больше о продвижении')
    }

    return () => (
      <section class="py-20 bg-gradient-to-b from-cs-dark to-cs-gray">
        <div class="container mx-auto px-4">
          <div class="text-center mb-16">
            <h2 class="font-heading text-4xl md:text-5xl font-bold mb-4">
              <span class="text-cs-orange">Раскрутка</span>
              <span class="bg-gradient-to-r from-white to-cs-light bg-clip-text text-transparent">
                {' '}серверов
              </span>
            </h2>
            <p class="text-xl text-cs-light/80 max-w-2xl mx-auto">
              Выведите ваш сервер в топ и привлекайте больше игроков с нашими инструментами продвижения
            </p>
          </div>
          
          <div class="flex flex-col lg:flex-row items-center gap-12">
            <div class="lg:w-1/2">
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {features.map(feature => (
                  <div
                    key={feature.title}
                    class="glass-card p-6 group hover:border-cs-orange/30 transition-all duration-300"
                  >
                    <div class="w-12 h-12 bg-gradient-to-br from-cs-orange to-orange-600 rounded-xl flex items-center justify-center mb-4 glow-orange">
                      <i class={feature.icon + " text-white text-lg"}></i>
                    </div>
                    <h3 class="font-heading text-lg font-bold text-white mb-2">
                      {feature.title}
                    </h3>
                    <p class="text-cs-light/80 text-sm leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                ))}
              </div>
              
              <button class="btn-primary w-full mt-8" onClick={handleLearnMore}>
                <i class="fas fa-rocket mr-3"></i>
                Начать продвижение
              </button>
            </div>
            
            <div class="lg:w-1/2">
              <div class="glass-card p-8">
                <h3 class="font-heading text-2xl font-bold text-center text-white mb-8">
                  Пакеты продвижения
                </h3>
                
                <div class="space-y-6">
                  {serverStore.promotionPlans.map(plan => (
                    <div
                      key={plan.name}
                      class={`p-6 rounded-2xl border-2 transition-all duration-300 cursor-pointer group hover:scale-105 ${plan.color}`}
                    >
                      <div class="flex justify-between items-center mb-4">
                        <h4 class="font-heading text-xl font-bold text-white">
                          {plan.name}
                        </h4>
                        <span class={`font-bold text-2xl ${plan.textColor}`}>
                          {plan.price}
                        </span>
                      </div>
                      <p class="text-cs-light/80 mb-4">
                        {plan.description}
                      </p>
                      <div class="flex items-center justify-between">
                        <span class="text-sm text-cs-light/60 group-hover:text-cs-orange transition-colors">
                          Популярный выбор
                        </span>
                        <button class={`px-4 py-2 rounded-lg font-semibold text-sm transition-all duration-300 ${
                          plan.name === 'Продвинутый' ? 'btn-primary' : 'btn-outline'
                        }`}>
                          Выбрать
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    )
  }
})