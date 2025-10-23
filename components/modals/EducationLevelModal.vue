<template>
  <a-modal
    :open="visible"
    title="Thêm trình độ đào tạo mới"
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
      <a-form-item label="Tên trình độ" name="name">
        <a-input v-model:value="formData.name" placeholder="Nhập tên trình độ" />
      </a-form-item>

      <a-form-item label="Mô tả" name="description">
        <a-textarea
          v-model:value="formData.description"
          placeholder="Nhập mô tả về trình độ"
          :rows="3"
        />
      </a-form-item>

      <a-form-item label="Loại bằng cấp" name="degreeType">
        <a-select v-model:value="formData.degreeType" placeholder="Chọn loại bằng cấp">
          <a-select-option value="Trung cấp">Trung cấp</a-select-option>
          <a-select-option value="Cao đẳng">Cao đẳng</a-select-option>
          <a-select-option value="Đại học">Đại học</a-select-option>
          <a-select-option value="Sau đại học">Sau đại học</a-select-option>
        </a-select>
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

interface EducationLevel {
  name: string
  description: string
  degreeType: string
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

const formData = ref<EducationLevel>({
  name: '',
  description: '',
  degreeType: '',
  status: 'active'
})

const rules = {
  name: [
    { required: true, message: 'Vui lòng nhập tên trình độ', trigger: 'blur' }
  ],
  degreeType: [
    { required: true, message: 'Vui lòng chọn loại bằng cấp', trigger: 'change' }
  ]
}

const handleSubmit = async () => {
  try {
    await formRef.value.validate()
    loading.value = true

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))

    message.success('Thêm trình độ đào tạo thành công')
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
      description: '',
      degreeType: '',
      status: 'active'
    }
  }
})
</script>
