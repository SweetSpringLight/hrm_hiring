<template>
  <a-modal
    :open="visible"
    title="Thêm loại tiềm năng mới"
    width="600px"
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
      <a-form-item label="Tên loại tiềm năng" name="name">
        <a-input v-model:value="formData.name" placeholder="Nhập tên loại tiềm năng" />
      </a-form-item>

      <a-form-item label="Mô tả" name="description">
        <a-textarea
          v-model:value="formData.description"
          placeholder="Nhập mô tả về loại tiềm năng"
          :rows="3"
        />
      </a-form-item>

      <a-form-item label="Tiêu chí đánh giá" name="criteria">
        <a-textarea
          v-model:value="formData.criteria"
          placeholder="Nhập các tiêu chí đánh giá tiềm năng"
          :rows="4"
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

interface PotentialType {
  name: string
  description: string
  criteria: string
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

const formData = ref<PotentialType>({
  name: '',
  description: '',
  criteria: '',
  status: 'active'
})

const rules = {
  name: [
    { required: true, message: 'Vui lòng nhập tên loại tiềm năng', trigger: 'blur' }
  ],
  criteria: [
    { required: true, message: 'Vui lòng nhập tiêu chí đánh giá', trigger: 'blur' }
  ]
}

const handleSubmit = async () => {
  try {
    await formRef.value.validate()
    loading.value = true

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))

    message.success('Thêm loại tiềm năng thành công')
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
      criteria: '',
      status: 'active'
    }
  }
})
</script>
