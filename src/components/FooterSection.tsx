import { defineComponent, type PropType } from 'vue'

interface Link {
  name: string
  url: string
}

export default defineComponent({
  name: 'FooterSection',
  props: {
    title: {
      type: String,
      required: true
    },
    links: {
      type: Array as PropType<Link[]>,
      required: true
    }
  },
  setup(props) {
    return () => (
      <div>
        <h4 class="font-heading text-base font-bold text-white mb-3">{props.title}</h4>
        <ul class="space-y-2">
          {props.links.map(link => (
            <li key={link.name}>
              <a 
                href={link.url} 
                class="text-cs-light/80 hover:text-cs-orange transition-all duration-300 flex items-center group text-sm"
              >
                <span class="w-1.5 h-1.5 bg-cs-orange rounded-full opacity-0 group-hover:opacity-100 mr-2 transition-all duration-300"></span>
                {link.name}
              </a>
            </li>
          ))}
        </ul>
      </div>
    )
  }
})