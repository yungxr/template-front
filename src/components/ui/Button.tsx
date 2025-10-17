import { defineComponent, type PropType } from 'vue'

export default defineComponent({
  name: 'Button',
  props: {
    variant: {
      type: String as PropType<'primary' | 'secondary' | 'outline'>,
      default: 'primary'
    },
    disabled: {
      type: Boolean,
      default: false
    },
    type: {
      type: String as PropType<'button' | 'submit'>,
      default: 'button'
    }
  },
  emits: ['click'],
  setup(props, { emit, slots }) {
    const baseClasses = 'px-6 py-3 rounded-lg font-bold transition duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-cs-orange'
    
    const variantClasses = {
      primary: 'bg-cs-orange hover:bg-orange-600 text-white',
      secondary: 'border-2 border-white hover:bg-white hover:text-cs-dark text-white',
      outline: 'border-2 border-cs-orange text-cs-orange hover:bg-cs-orange hover:text-white'
    }

    const handleClick = (event: MouseEvent) => {
      if (!props.disabled) {
        emit('click', event)
      }
    }

    return () => (
      <button
        type={props.type}
        class={[
          baseClasses,
          variantClasses[props.variant],
          props.disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'
        ]}
        disabled={props.disabled}
        onClick={handleClick}
      >
        {slots.default?.()}
      </button>
    )
  }
})