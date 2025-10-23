<template>
  <a-modal
    :open="visible"
    title="Thêm vị trí công việc mới"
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
      <a-row :gutter="16">
        <a-col :span="12">
          <a-form-item label="Mã vị trí" name="code">
            <a-input v-model:value="formData.code" placeholder="Nhập mã vị trí" />
          </a-form-item>
        </a-col>
        <a-col :span="12">
          <a-form-item label="Tên vị trí" name="name">
            <a-input v-model:value="formData.name" placeholder="Nhập tên vị trí" />
          </a-form-item>
        </a-col>
      </a-row>

      <a-row :gutter="16">
        <a-col :span="12">
          <a-form-item label="Phòng ban" name="department">
            <a-select v-model:value="formData.department" placeholder="Chọn phòng ban">
              <a-select-option value="Kinh doanh">Kinh doanh</a-select-option>
              <a-select-option value="Hành chính">Hành chính</a-select-option>
              <a-select-option value="Kế toán">Kế toán</a-select-option>
              <a-select-option value="Kỹ thuật">Kỹ thuật</a-select-option>
              <a-select-option value="IT">IT</a-select-option>
              <a-select-option value="Vận chuyển">Vận chuyển</a-select-option>
            </a-select>
          </a-form-item>
        </a-col>
        <a-col :span="12">
          <a-form-item label="Cấp bậc" name="level">
            <a-select v-model:value="formData.level" placeholder="Chọn cấp bậc">
              <a-select-option value="Junior">Junior</a-select-option>
              <a-select-option value="Mid">Mid</a-select-option>
              <a-select-option value="Senior">Senior</a-select-option>
              <a-select-option value="Manager">Manager</a-select-option>
              <a-select-option value="Director">Director</a-select-option>
            </a-select>
          </a-form-item>
        </a-col>
      </a-row>

      <a-form-item label="Kỹ năng yêu cầu" name="skills">
        <a-textarea
          v-model:value="formData.skills"
          placeholder="Nhập các kỹ năng yêu cầu, phân cách bằng dấu phẩy"
          :rows="3"
        />
      </a-form-item>

      <a-form-item label="Mô tả công việc" name="description">
        <a-textarea
          v-model:value="formData.description"
          placeholder="Nhập mô tả chi tiết về công việc"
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

interface JobPosition {
  code: string
  name: string
  department: string
  level: string
  skills: string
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

const formData = ref<JobPosition>({
  code: '',
  name: '',
  department: '',
  level: '',
  skills: '',
  description: '',
  status: 'active'
})

const rules = {
  code: [
    { required: true, message: 'Vui lòng nhập mã vị trí', trigger: 'blur' }
  ],
  name: [
    { required: true, message: 'Vui lòng nhập tên vị trí', trigger: 'blur' }
  ],
  department: [
    { required: true, message: 'Vui lòng chọn phòng ban', trigger: 'change' }
  ],
  level: [
    { required: true, message: 'Vui lòng chọn cấp bậc', trigger: 'change' }
  ]
}

const handleSubmit = async () => {
  try {
    await formRef.value.validate()
    loading.value = true

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))

    message.success('Thêm vị trí công việc thành công')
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
      code: '',
      name: '',
      department: '',
      level: '',
      skills: '',
      description: '',
      status: 'active'
    }
  }
})
</script>
