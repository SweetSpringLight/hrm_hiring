<template>
  <a-modal
    :open="visible"
    title="Thêm lý do loại ứng viên mới"
    width="500px"
    :confirm-loading="loading"
    @ok="handleSubmit"
    @cancel="handleCancel"
    @update:open="$emit('update:visible', $event)"
  >
    <a-form
      ref="formRef"
      :model="formData"
      :rules="rules"
      layout="vertical"
    >
      <a-form-item label="Tên lý do" name="name">
        <a-input v-model:value="formData.name" placeholder="Nhập tên lý do" />
      </a-form-item>

      <a-form-item label="Danh mục" name="category">
        <a-select v-model:value="formData.category" placeholder="Chọn danh mục">
          <a-select-option value="Kỹ thuật">Kỹ thuật</a-select-option>
          <a-select-option value="Kinh nghiệm">Kinh nghiệm</a-select-option>
          <a-select-option value="Tài chính">Tài chính</a-select-option>
          <a-select-option value="Văn hóa">Văn hóa</a-select-option>
          <a-select-option value="Thái độ">Thái độ</a-select-option>
          <a-select-option value="Khác">Khác</a-select-option>
        </a-select>
      </a-form-item>

      <a-form-item label="Mô tả" name="description">
        <a-textarea
          v-model:value="formData.description"
          placeholder="Nhập mô tả chi tiết về lý do"
          :rows="3"
        />
      </a-form-item>

      <a-form-item label="Trạng thái" name="status">
        <a-radio-group v-model:value="formData.status">
          <a-radio value="active">Đang sử dụng</a-radio>
          <a-radio value="inactive">Không hoạt động</a-radio>
        </a-radio-group>
      </a-form-item>
    </a-form>
  </a-modal>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { message } from 'ant-design-vue'

interface RejectionReason {
  name: string
  category: string
  description: string
  status: 'active' | 'inactive'
}

const props = defineProps<{
  visible: boolean
}>()

const emit = defineEmits<{
  'update:visible': [value: boolean]
  'success': []
}>()

const formRef = ref()
const loading = ref(false)

const formData = ref<RejectionReason>({
  name: '',
  category: '',
  description: '',
  status: 'active'
})

const rules = {
  name: [
    { required: true, message: 'Vui lòng nhập tên lý do', trigger: 'blur' }
  ],
  category: [
    { required: true, message: 'Vui lòng chọn danh mục', trigger: 'change' }
  ]
}

const handleSubmit = async () => {
  try {
    await formRef.value.validate()
    loading.value = true

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))

    message.success('Thêm lý do loại ứng viên thành công')
    emit('success')
    handleCancel()
  } catch (error) {
    console.error('Validation failed:', error)
  } finally {
    loading.value = false
  }
}

const handleCancel = () => {
  formRef.value?.resetFields()
  emit('update:visible', false)
}

// Reset form when modal opens
watch(() => props.visible, (newVal) => {
  if (newVal) {
    formData.value = {
      name: '',
      category: '',
      description: '',
      status: 'active'
    }
  }
})
</script>
