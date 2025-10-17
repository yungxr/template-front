import { defineComponent } from 'vue'

export default defineComponent({
  name: 'Stats',
  setup() {
    const stats = [
      { number: '1,247', label: 'Активных серверов', icon: 'fas fa-server' },
      { number: '24,589', label: 'Игроков онлайн', icon: 'fas fa-users' },
      { number: '856', label: 'Серверов в топе', icon: 'fas fa-trophy' },
      { number: '98%', label: 'Стабильность работы', icon: 'fas fa-chart-line' }
    ]

    return () => (
      <section class="relative py-20 bg-gradient-to-b from-cs-gray to-cs-dark">
        <div class="container mx-auto px-4">
          <div class="text-center mb-16">
            <h2 class="font-heading text-4xl md:text-5xl font-bold mb-4">
              <span class="bg-gradient-to-r from-white to-cs-light bg-clip-text text-transparent">
                Статистика
              </span>
              <span class="text-cs-orange"> в реальном времени</span>
            </h2>
            <p class="text-xl text-cs-light/80 max-w-2xl mx-auto">
              Актуальные данные по всем серверам Counter-Strike 1.6
            </p>
          </div>
          
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div
                key={stat.label}
                class="glass-card p-8 text-center transform hover:scale-105 transition-all duration-500 group"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div class="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-cs-orange to-orange-600 rounded-2xl flex items-center justify-center shadow-lg glow-orange group-hover:glow-orange transition-all duration-300">
                  <i class={stat.icon + " text-white text-xl"}></i>
                </div>
                <div class="text-3xl font-bold text-white font-heading mb-2">{stat.number}</div>
                <div class="text-cs-light/80">{stat.label}</div>
                <div class="w-0 h-0.5 bg-cs-orange mx-auto mt-4 group-hover:w-12 transition-all duration-300"></div>
              </div>
            ))}
          </div>
        </div>
      </section>
    )
  }
})