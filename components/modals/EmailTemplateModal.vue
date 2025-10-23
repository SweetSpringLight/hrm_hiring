<template>
  <a-modal
    :open="visible"
    title="Thêm mẫu email mới"
    width="700px"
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
          <a-form-item label="Tên mẫu" name="name">
            <a-input v-model:value="formData.name" placeholder="Nhập tên mẫu email" />
          </a-form-item>
        </a-col>
        <a-col :span="12">
          <a-form-item label="Loại" name="type">
            <a-select v-model:value="formData.type" placeholder="Chọn loại mẫu">
              <a-select-option value="application_confirmation">Xác nhận ứng tuyển</a-select-option>
              <a-select-option value="interview_invitation">Mời phỏng vấn</a-select-option>
              <a-select-option value="re_interview_invitation">Mời phỏng vấn lại</a-select-option>
              <a-select-option value="candidate_rejection">Từ chối ứng viên</a-select-option>
              <a-select-option value="re_application_invitation">Mời ứng tuyển lại</a-select-option>
            </a-select>
          </a-form-item>
        </a-col>
      </a-row>

      <a-form-item label="Tiêu đề email" name="subject">
        <a-input v-model:value="formData.subject" placeholder="Nhập tiêu đề email" />
      </a-form-item>

      <a-form-item label="Nội dung email" name="content">
        <a-textarea
          v-model:value="formData.content"
          placeholder="Nhập nội dung email. Sử dụng {{variable}} để chèn biến động"
          :rows="8"
        />
      </a-form-item>

      <a-form-item label="Biến có sẵn">
        <div class="variable-list">
          <a-tag
            v-for="variable in availableVariables"
            :key="variable"
            @click="insertVariable(variable)"
            style="cursor: pointer; margin: 2px;"
          >
            {{ variable }}
          </a-tag>
        </div>
      </a-form-item>

      <a-form-item label="Trạng thái" name="active">
        <a-radio-group v-model:value="formData.active">
          <a-radio :value="true">Đang sử dụng</a-radio>
          <a-radio :value="false">Không hoạt động</a-radio>
        </a-radio-group>
      </a-form-item>
    </a-form>
  </a-modal>
</template>

<script setup lang="ts">
import { ref, watch, computed } from 'vue'
import { message } from 'ant-design-vue'

interface EmailTemplate {
  name: string
  type: string
  subject: string
  content: string
  active: boolean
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

const formData = ref<EmailTemplate>({
  name: '',
  type: '',
  subject: '',
  content: '',
  active: true
})

const rules = {
  name: [
    { required: true, message: 'Vui lòng nhập tên mẫu', trigger: 'blur' }
  ],
  type: [
    { required: true, message: 'Vui lòng chọn loại mẫu', trigger: 'change' }
  ],
  subject: [
    { required: true, message: 'Vui lòng nhập tiêu đề', trigger: 'blur' }
  ],
  content: [
    { required: true, message: 'Vui lòng nhập nội dung', trigger: 'blur' }
  ]
} as any

const availableVariables = [
  '{{candidate_name}}',
  '{{position_title}}',
  '{{company_name}}',
  '{{application_date}}',
  '{{next_steps}}',
  '{{interview_date}}',
  '{{interviewer_name}}',
  '{{location}}',
  '{{preparation_notes}}',
  '{{previous_feedback}}',
  '{{next_round_date}}',
  '{{updated_requirements}}',
  '{{feedback}}',
  '{{future_opportunities}}',
  '{{new_position}}',
  '{{application_process}}',
  '{{timeline}}'
]

const insertVariable = (variable: string) => {
  const textarea = document.querySelector('textarea[placeholder*="Nhập nội dung email"]') as HTMLTextAreaElement
  if (textarea) {
    const start = textarea.selectionStart
    const end = textarea.selectionEnd
    const text = formData.value.content
    const before = text.substring(0, start)
    const after = text.substring(end)
    formData.value.content = before + variable + after

    // Set cursor position after the inserted variable
    setTimeout(() => {
      textarea.focus()
      textarea.setSelectionRange(start + variable.length, start + variable.length)
    }, 0)
  }
}

const handleSubmit = async () => {
  try {
    await formRef.value.validate()
    loading.value = true

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))

    message.success('Thêm mẫu email thành công')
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
      type: '',
      subject: '',
      content: '',
      active: true
    }
  }
})
</script>

<style scoped>
.variable-list {
  max-height: 120px;
  overflow-y: auto;
  border: 1px solid #d9d9d9;
  border-radius: 6px;
  padding: 8px;
  background: #fafafa;
}
</style>
