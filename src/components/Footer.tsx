import { defineComponent } from 'vue'
import FooterSection from './FooterSection.tsx'

export default defineComponent({
  name: 'Footer',
  setup() {
    const navigationLinks = [
      { name: 'Главная', url: '/' },
      { name: 'Серверы', url: '/servers' },
      { name: 'Статистика', url: '/statistics' },
      { name: 'Раскрутка', url: '/promotion' }
    ]

    const infoLinks = [
      { name: 'О нас', url: '/about' },
      { name: 'Контакты', url: '/contacts' },
      { name: 'Правила', url: '/rules' },
      { name: 'Помощь', url: '/help' }
    ]

    const socials = [
      { name: 'Discord', icon: 'fab fa-discord', url: '#' },
      { name: 'Telegram', icon: 'fab fa-telegram', url: '#' },
      { name: 'VK', icon: 'fab fa-vk', url: '#' },
      { name: 'YouTube', icon: 'fab fa-youtube', url: '#' }
    ]

    const contacts = [
      { type: 'email', icon: 'fas fa-envelope', label: 'Email', value: 'support@csmonitor.ru' },
      { type: 'discord', icon: 'fab fa-discord', label: 'Discord', value: 'CSMonitor#1234' },
      { type: 'telegram', icon: 'fab fa-telegram', label: 'Telegram', value: '@csmonitor' }
    ]

    const bottomLinks = [
      { name: 'Политика', url: '#' },
      { name: 'Условия', url: '#' },
      { name: 'Cookie', url: '#' }
    ]

    return () => (
      <footer class="bg-cs-dark border-t border-white/10">
        <div class="container mx-auto px-4 py-8 sm:py-12">
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            <div class="sm:col-span-2 lg:col-span-1">
              <div class="flex items-center space-x-3 mb-4">
                <div class="w-10 h-10 bg-gradient-to-br from-cs-orange to-orange-600 rounded-xl flex items-center justify-center shadow-lg glow-orange">
                  <i class="fas fa-server text-white text-lg"></i>
                </div>
                <div>
                  <span class="font-heading text-xl font-bold bg-gradient-to-r from-white to-cs-light bg-clip-text text-transparent">
                    CS<span class="text-cs-orange">Monitor</span>
                  </span>
                  <p class="text-xs text-cs-light/70"></p>
                </div>
              </div>
              <p class="text-cs-light/80 text-sm mb-4 leading-relaxed">
                Ведущая платформа для мониторинга и продвижения серверов Counter-Strike 1.6
              </p>
              <div class="flex space-x-2">
                {socials.map(social => (
                  <a
                    key={social.name}
                    href={social.url}
                    class="w-8 h-8 bg-white/5 hover:bg-cs-orange border border-white/10 rounded-lg flex items-center justify-center transition-all duration-300 hover:border-cs-orange"
                    title={social.name}
                  >
                    <i class={social.icon + " text-cs-light hover:text-white text-xs"}></i>
                  </a>
                ))}
              </div>
            </div>
            
            <FooterSection title="Навигация" links={navigationLinks} />
            
            <FooterSection title="Информация" links={infoLinks} />
            
            <div class="sm:col-span-2 lg:col-span-1">
              <h4 class="font-heading text-base font-bold text-white mb-4">Контакты</h4>
              <div class="space-y-3">
                {contacts.map(contact => (
                  <div
                    key={contact.type}
                    class="flex items-center space-x-2 text-cs-light/80 hover:text-cs-orange transition-colors duration-300 cursor-pointer group"
                  >
                    <div class="w-8 h-8 bg-white/5 rounded flex items-center justify-center group-hover:bg-cs-orange transition-colors duration-300 flex-shrink-0">
                      <i class={contact.icon + " text-cs-orange group-hover:text-white text-xs"}></i>
                    </div>
                    <div class="min-w-0 flex-1">
                      <div class="font-medium text-white text-sm truncate">{contact.label}</div>
                      <div class="text-xs truncate">{contact.value}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        
        <div class="border-t border-white/10">
          <div class="container mx-auto px-4 py-4">
            <div class="flex flex-col sm:flex-row justify-between items-center space-y-2 sm:space-y-0">
              <div class="text-cs-light/70 text-xs text-center sm:text-left">
                &copy; 2005 CSMonitor. Все права защищены.
              </div>
              <div class="flex flex-wrap justify-center gap-3 sm:gap-4 text-xs">
                {bottomLinks.map(link => (
                  <a
                    key={link.name}
                    href={link.url}
                    class="text-cs-light/70 hover:text-cs-orange transition-colors duration-300 whitespace-nowrap"
                  >
                    {link.name}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </footer>
    )
  }
})