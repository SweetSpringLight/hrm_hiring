<template>
  <a-modal
    v-model:open="visible"
    title="Thêm bình luận"
    width="500px"
    :confirm-loading="loading"
    @ok="handleSubmit"
    @cancel="handleCancel"
  >
    <a-form
      ref="formRef"
      :model="formData"
      :rules="rules"
      layout="vertical"
    >
      <a-form-item label="Nội dung bình luận" name="content">
        <a-textarea
          v-model:value="formData.content"
          placeholder="Nhập nội dung bình luận"
          :rows="6"
        />
      </a-form-item>

      <a-form-item label="Tùy chọn">
        <a-checkbox v-model:checked="formData.isPrivate">
          Bình luận riêng tư (chỉ hiển thị với team nội bộ)
        </a-checkbox>
      </a-form-item>
    </a-form>
  </a-modal>
</template>

<script setup lang="ts">
interface Props {
  visible: boolean
  candidateId: string
}

interface Emits {
  (e: 'update:visible', value: boolean): void
  (e: 'success'): void
}

const props = defineProps<Props>()
const emit = defineEmits<Emits>()

const formRef = ref()
const loading = ref(false)

const formData = ref({
  content: '',
  isPrivate: false
})

const rules = {
  content: [
    { required: true, message: 'Vui lòng nhập nội dung bình luận', trigger: 'blur' }
  ]
}

const visible = computed({
  get: () => props.visible,
  set: (value) => emit('update:visible', value)
})

const handleSubmit = async () => {
  try {
    await formRef.value.validate()
    loading.value = true

    // TODO: Implement comment creation
    console.log('Creating comment:', formData.value)

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))

    message.success('Bình luận đã được thêm thành công!')
    emit('success')
    handleCancel()

  } catch (error) {
    console.error('Error creating comment:', error)
    message.error('Có lỗi xảy ra khi thêm bình luận')
  } finally {
    loading.value = false
  }
}

const handleCancel = () => {
  visible.value = false
  resetForm()
}

const resetForm = () => {
  formData.value = {
    content: '',
    isPrivate: false
  }
  formRef.value?.resetFields()
}
</script>

<style scoped>
.ant-form-item {
  margin-bottom: 16px;
}
</style>
