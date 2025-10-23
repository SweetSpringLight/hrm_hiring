<template>
  <a-modal
    v-model:open="visible"
    title="Gửi email"
    width="700px"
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
      <a-form-item label="Mẫu email" name="template">
        <a-select
          v-model:value="formData.template"
          placeholder="Chọn mẫu email"
          @change="handleTemplateChange"
        >
          <a-select-option value="interview_invitation">Mời phỏng vấn</a-select-option>
          <a-select-option value="application_confirmation">Xác nhận ứng tuyển</a-select-option>
          <a-select-option value="rejection">Thông báo từ chối</a-select-option>
          <a-select-option value="custom">Email tùy chỉnh</a-select-option>
        </a-select>
      </a-form-item>

      <a-form-item label="Tiêu đề" name="subject">
        <a-input v-model:value="formData.subject" placeholder="Nhập tiêu đề email" />
      </a-form-item>

      <a-form-item label="Nội dung" name="content">
        <a-textarea
          v-model:value="formData.content"
          placeholder="Nhập nội dung email"
          :rows="8"
        />
      </a-form-item>

      <a-form-item label="Tùy chọn">
        <a-space direction="vertical">
          <a-checkbox v-model:checked="formData.sendCopy">
            Gửi bản sao cho tôi
          </a-checkbox>
          <a-checkbox v-model:checked="formData.trackOpens">
            Theo dõi email đã mở
          </a-checkbox>
        </a-space>
      </a-form-item>
    </a-form>
  </a-modal>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { message } from 'ant-design-vue'

interface Props {
  visible: boolean
  candidate?: any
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
  template: '',
  subject: '',
  content: '',
  sendCopy: false,
  trackOpens: true
})

const rules = {
  template: [
    { required: true, message: 'Vui lòng chọn mẫu email', trigger: 'change' }
  ],
  subject: [
    { required: true, message: 'Vui lòng nhập tiêu đề', trigger: 'blur' }
  ],
  content: [
    { required: true, message: 'Vui lòng nhập nội dung', trigger: 'blur' }
  ]
}

const visible = computed({
  get: () => props.visible,
  set: (value) => emit('update:visible', value)
})

const emailTemplates = {
  interview_invitation: {
    subject: 'Mời phỏng vấn - {{position}}',
    content: `Chào {{candidate_name}},

Chúng tôi rất ấn tượng với hồ sơ của bạn và muốn mời bạn tham gia phỏng vấn cho vị trí {{position}}.

Chi tiết phỏng vấn:
- Thời gian: {{interview_date}} lúc {{interview_time}}
- Địa điểm: {{interview_location}}
- Thời lượng: {{interview_duration}}

Vui lòng xác nhận tham gia bằng cách trả lời email này.

Trân trọng,
{{company_name}} HR Team`
  },
  application_confirmation: {
    subject: 'Xác nhận ứng tuyển - {{position}}',
    content: `Chào {{candidate_name}},

Cảm ơn bạn đã quan tâm đến vị trí {{position}} tại {{company_name}}.

Chúng tôi đã nhận được đơn ứng tuyển của bạn và sẽ xem xét cẩn thận. Chúng tôi sẽ liên hệ với bạn trong vòng 5-7 ngày làm việc.

Trân trọng,
{{company_name}} HR Team`
  },
  rejection: {
    subject: 'Thông báo kết quả ứng tuyển - {{position}}',
    content: `Chào {{candidate_name}},

Cảm ơn bạn đã quan tâm đến vị trí {{position}} tại {{company_name}}.

Sau khi xem xét cẩn thận, chúng tôi đã quyết định không tiếp tục với đơn ứng tuyển của bạn lúc này. Chúng tôi sẽ lưu hồ sơ của bạn và có thể liên hệ trong tương lai nếu có vị trí phù hợp.

Chúc bạn thành công trong sự nghiệp.

Trân trọng,
{{company_name}} HR Team`
  }
}

const handleTemplateChange = (template: string) => {
  if (template && template !== 'custom' && emailTemplates[template]) {
    const templateData = emailTemplates[template]
    formData.value.subject = templateData.subject
    formData.value.content = templateData.content
  }
}

const handleSubmit = async () => {
  try {
    await formRef.value.validate()
    loading.value = true

    // TODO: Implement email sending
    console.log('Sending email:', formData.value)

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))

    message.success('Email đã được gửi thành công!')
    emit('success')
    handleCancel()

  } catch (error) {
    console.error('Error sending email:', error)
    message.error('Có lỗi xảy ra khi gửi email')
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
    template: '',
    subject: '',
    content: '',
    sendCopy: false,
    trackOpens: true
  }
  formRef.value?.resetFields()
}
</script>

<style scoped>
.ant-form-item {
  margin-bottom: 16px;
}
</style>
