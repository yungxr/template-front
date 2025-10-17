import { defineComponent } from 'vue'

export default defineComponent({
  name: 'Hero',
  setup() {
    const stats = [
      { number: '1,247', label: 'Активных серверов' },
      { number: '98%', label: 'Стабильность' },
      { number: '856', label: 'В топе' },
      { number: '5,000+', label: 'Пользователей' }
    ]

    const handleAddServer = () => {
      console.log('Добавить сервер')
    }

    const handleFindServer = () => {
      console.log('Найти сервер')
    }

    return () => (
      <section class="relative gradient-bg overflow-hidden">
        <div class="absolute inset-0">
          <div class="absolute top-1/4 left-1/4 w-64 h-64 bg-cs-orange/10 rounded-full blur-3xl float-animation"></div>
          <div class="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl float-animation" style={{ animationDelay: '1.5s' }}></div>
        </div>
        
        <div class="relative container mx-auto px-4 py-20 md:py-32">
          <div class="text-center max-w-4xl mx-auto">
            <div class="inline-flex items-center space-x-2 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl px-4 py-2 mb-8">
              <span class="w-2 h-2 bg-green-500 rounded-full pulse-online"></span>
              <span class="text-sm font-semibold text-cs-light">24,589 игроков онлайн</span>
            </div>
            
            <h1 class="font-heading text-5xl md:text-7xl font-bold mb-6 leading-tight">
              <span class="bg-gradient-to-r from-white via-cs-light to-cs-orange bg-clip-text text-transparent">
                Лучшие
              </span>
              <br />
              <span class="hero-gradient bg-clip-text text-transparent">
                серверы CS 1.6
              </span>
            </h1>
            
            <p class="text-xl md:text-2xl mb-8 max-w-2xl mx-auto text-cs-light/80 leading-relaxed">
              Современная платформа для мониторинга, статистики и продвижения 
              <span class="text-cs-orange font-semibold"> Counter-Strike 1.6</span> серверов
            </p>
            
            <div class="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-6 mb-12">
              <button class="btn-primary text-lg" onClick={handleAddServer}>
                <i class="fas fa-plus-circle mr-3"></i>
                Добавить сервер
              </button>
              <button class="btn-secondary text-lg" onClick={handleFindServer}>
                <i class="fas fa-search mr-3"></i>
                Найти сервер
              </button>
            </div>
            
            <div class="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-2xl mx-auto">
              {stats.map(stat => (
                <div key={stat.label} class="text-center">
                  <div class="text-2xl md:text-3xl font-bold text-cs-orange font-heading">{stat.number}</div>
                  <div class="text-sm text-cs-light/70">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
        
        <div class="absolute bottom-8 left-1/2 transform -translate-x-1/2">
          <div class="w-6 h-10 border-2 border-cs-orange/50 rounded-full flex justify-center">
            <div class="w-1 h-3 bg-cs-orange rounded-full mt-2 animate-bounce"></div>
          </div>
        </div>
      </section>
    )
  }
})