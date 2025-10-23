import { ref, watch } from 'vue'

export function useModal() {
  const visible = ref(false)
  const loading = ref(false)

  const show = () => {
    visible.value = true
  }

  const hide = () => {
    visible.value = false
  }

  const toggle = () => {
    visible.value = !visible.value
  }

  const setLoading = (value: boolean) => {
    loading.value = value
  }

  return {
    visible,
    loading,
    show,
    hide,
    toggle,
    setLoading
  }
}

export function useFormModal<T extends Record<string, any>>(
  initialData: T,
  onSubmit: (data: T) => Promise<void>
) {
  const { visible, loading, hide, setLoading } = useModal()
  const formData = ref<T>({ ...initialData })
  const formRef = ref()

  const resetForm = () => {
    formData.value = { ...initialData }
    formRef.value?.resetFields()
  }

  const handleSubmit = async () => {
    try {
      await formRef.value?.validate()
      setLoading(true)
      await onSubmit(formData.value)
      hide()
      resetForm()
    } catch (error) {
      console.error('Form submission failed:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleCancel = () => {
    hide()
    resetForm()
  }

  // Reset form when modal opens
  watch(visible, (newValue) => {
    if (newValue) {
      resetForm()
    }
  })

  return {
    visible,
    loading,
    formData,
    formRef,
    show: () => {
      visible.value = true
      resetForm()
    },
    hide,
    handleSubmit,
    handleCancel
  }
}
