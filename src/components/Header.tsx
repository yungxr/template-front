import { defineComponent, ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'

export default defineComponent({
  name: 'Header',
  setup() {
    const router = useRouter()
    const route = useRoute()
    const isMobileMenuOpen = ref(false)

    const navigation = [
      { name: 'Главная', path: '/' },
      { name: 'Серверы', path: '/servers' },
      { name: 'Статистика', path: '/statistics' },
      { name: 'Раскрутка', path: '/promotion' }
    ]

    const navigate = (path: string) => {
      router.push(path)
    }

    const navigateMobile = (path: string) => {
      isMobileMenuOpen.value = false
      router.push(path)
    }

    const handleLogin = () => {
      console.log('Login clicked')
      isMobileMenuOpen.value = false
    }

    return () => (
      <header class="bg-cs-dark/95 backdrop-blur-md border-b border-white/10 sticky top-0 z-50 shadow-2xl">
        <div class="container mx-auto px-4 py-3">
          <div class="flex justify-between items-center">
            <div class="flex items-center space-x-2 cursor-pointer group" onClick={() => navigate('/')}>
              <div class="relative">
                <div class="w-10 h-10 bg-gradient-to-br from-cs-orange to-orange-600 rounded-xl flex items-center justify-center shadow-lg glow-orange">
                  <i class="fas fa-server text-white text-lg"></i>
                </div>
                <div class="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-cs-dark pulse-online"></div>
              </div>
              <div class="hidden sm:block">
                <span class="font-heading text-xl font-bold bg-gradient-to-r from-white to-cs-light bg-clip-text text-transparent">
                  CS<span class="text-cs-orange">Monitor</span>
                </span>
              </div>
            </div>
            
            <nav class="hidden lg:flex items-center space-x-1 bg-cs-gray/50 backdrop-blur-sm rounded-2xl p-1 border border-white/10">
              {navigation.map(item => (
                <a
                  key={item.path}
                  class={`nav-link px-4 rounded-xl ${route.path === item.path ? 'active' : ''}`}
                  onClick={() => navigate(item.path)}
                >
                  {item.name}
                </a>
              ))}
            </nav>
            
            <div class="flex items-center space-x-2">
              <button class="btn-primary hidden sm:flex text-sm px-4 py-2" onClick={handleLogin}>
                <i class="fas fa-sign-in-alt mr-2"></i>
                Войти
              </button>
              
              <button 
                class="lg:hidden w-9 h-9 flex items-center justify-center bg-white/5 rounded-xl border border-white/10 hover:border-cs-orange/50 transition-all duration-300"
                onClick={() => isMobileMenuOpen.value = !isMobileMenuOpen.value}
              >
                <i class="fas fa-bars"></i>
              </button>
            </div>
          </div>

          {isMobileMenuOpen.value && (
            <div class="lg:hidden mt-3 bg-cs-gray/95 backdrop-blur-md rounded-xl border border-white/10 p-4 animate-fade-in">
              <nav class="flex flex-col space-y-2">
                {navigation.map(item => (
                  <a
                    key={item.path}
                    class={`nav-link px-3 py-2 rounded-lg text-center ${route.path === item.path ? 'active' : ''}`}
                    onClick={() => navigateMobile(item.path)}
                  >
                    {item.name}
                  </a>
                ))}
                <button class="btn-primary w-full mt-2 py-2 sm:hidden" onClick={handleLogin}>
                  <i class="fas fa-sign-in-alt mr-2"></i>
                  Войти
                </button>
              </nav>
            </div>
          )}
        </div>
      </header>
    )
  }
})