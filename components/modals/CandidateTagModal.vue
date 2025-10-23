<template>
  <a-modal
    :open="visible"
    title="Thêm thẻ ứng viên mới"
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
      <a-form-item label="Tên thẻ" name="name">
        <a-input v-model:value="formData.name" placeholder="Nhập tên thẻ" />
      </a-form-item>

      <a-form-item label="Màu sắc" name="color">
        <a-select v-model:value="formData.color" placeholder="Chọn màu sắc">
          <a-select-option value="green">
            <a-tag color="green">Xanh lá</a-tag>
          </a-select-option>
          <a-select-option value="blue">
            <a-tag color="blue">Xanh dương</a-tag>
          </a-select-option>
          <a-select-option value="purple">
            <a-tag color="purple">Tím</a-tag>
          </a-select-option>
          <a-select-option value="orange">
            <a-tag color="orange">Cam</a-tag>
          </a-select-option>
          <a-select-option value="red">
            <a-tag color="red">Đỏ</a-tag>
          </a-select-option>
          <a-select-option value="cyan">
            <a-tag color="cyan">Xanh ngọc</a-tag>
          </a-select-option>
        </a-select>
      </a-form-item>

      <a-form-item label="Danh mục" name="category">
        <a-select v-model:value="formData.category" placeholder="Chọn danh mục">
          <a-select-option value="Đánh giá">Đánh giá</a-select-option>
          <a-select-option value="Kỹ năng">Kỹ năng</a-select-option>
          <a-select-option value="Vị trí">Vị trí</a-select-option>
          <a-select-option value="Kinh nghiệm">Kinh nghiệm</a-select-option>
          <a-select-option value="Trạng thái">Trạng thái</a-select-option>
        </a-select>
      </a-form-item>

      <a-form-item label="Mô tả" name="description">
        <a-textarea
          v-model:value="formData.description"
          placeholder="Nhập mô tả về thẻ"
          :rows="2"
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

interface CandidateTag {
  name: string
  color: string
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

const formData = ref<CandidateTag>({
  name: '',
  color: '',
  category: '',
  description: '',
  status: 'active'
})

const rules = {
  name: [
    { required: true, message: 'Vui lòng nhập tên thẻ', trigger: 'blur' }
  ],
  color: [
    { required: true, message: 'Vui lòng chọn màu sắc', trigger: 'change' }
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

    message.success('Thêm thẻ ứng viên thành công')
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
      color: '',
      category: '',
      description: '',
      status: 'active'
    }
  }
})
</script>
