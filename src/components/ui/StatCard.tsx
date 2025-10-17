import { defineComponent, type PropType } from 'vue'
import type { StatItem } from '@/types'

export default defineComponent({
  name: 'StatCard',
  props: {
    stat: {
      type: Object as PropType<StatItem>,
      required: true
    }
  },
  setup(props) {
    return () => (
      <div class="bg-cs-dark p-6 rounded-lg text-center">
        <div class="text-3xl font-bold text-cs-orange">{props.stat.number}</div>
        <div class="text-cs-light">{props.stat.label}</div>
      </div>
    )
  }
})