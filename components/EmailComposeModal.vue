<template>
  <a-modal
    v-model:open="visible"
    title="Soạn email"
    width="800px"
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
          placeholder="Chọn mẫu email (tùy chọn)"
          allow-clear
          @change="handleTemplateChange"
        >
          <a-select-option value="interview_invitation">Mời phỏng vấn</a-select-option>
          <a-select-option value="application_confirmation">Xác nhận ứng tuyển</a-select-option>
          <a-select-option value="rejection">Thông báo từ chối</a-select-option>
        </a-select>
      </a-form-item>

      <a-form-item label="Tiêu đề" name="subject">
        <a-input v-model:value="formData.subject" placeholder="Nhập tiêu đề email" />
      </a-form-item>

      <a-form-item label="Nội dung" name="content">
        <a-textarea
          v-model:value="formData.content"
          placeholder="Nhập nội dung email"
          :rows="10"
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
          <a-checkbox v-model:checked="formData.scheduleSend">
            Lên lịch gửi
          </a-checkbox>
        </a-space>
      </a-form-item>

      <a-form-item v-if="formData.scheduleSend" label="Thời gian gửi" name="scheduledDate">
        <a-date-picker
          v-model:value="formData.scheduledDate"
          show-time
          style="width: 100%"
          placeholder="Chọn thời gian gửi"
        />
      </a-form-item>
    </a-form>
  </a-modal>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { message } from 'ant-design-vue'

interface Props {
  visible: boolean
  candidateId: string
  template?: any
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
  trackOpens: true,
  scheduleSend: false,
  scheduledDate: null
})

const rules = {
  subject: [
    { required: true, message: 'Vui lòng nhập tiêu đề', trigger: 'blur' }
  ],
  content: [
    { required: true, message: 'Vui lòng nhập nội dung', trigger: 'blur' }
  ],
  scheduledDate: [
    { required: true, message: 'Vui lòng chọn thời gian gửi', trigger: 'change' }
  ]
}

const visible = computed({
  get: () => props.visible,
  set: (value) => emit('update:visible', value)
})

const emailTemplates = {
  interview_invitation: {
    subject: 'Mời phỏng vấn - Frontend Developer',
    content: `Chào bạn,

Chúng tôi rất ấn tượng với hồ sơ của bạn và muốn mời bạn tham gia phỏng vấn cho vị trí Frontend Developer.

Chi tiết phỏng vấn:
- Thời gian: [Ngày] lúc [Giờ]
- Địa điểm: [Địa điểm]
- Thời lượng: 1 giờ

Vui lòng xác nhận tham gia bằng cách trả lời email này.

Trân trọng,
HR Team`
  },
  application_confirmation: {
    subject: 'Xác nhận ứng tuyển - Frontend Developer',
    content: `Chào bạn,

Cảm ơn bạn đã quan tâm đến vị trí Frontend Developer tại công ty chúng tôi.

Chúng tôi đã nhận được đơn ứng tuyển của bạn và sẽ xem xét cẩn thận. Chúng tôi sẽ liên hệ với bạn trong vòng 5-7 ngày làm việc.

Trân trọng,
HR Team`
  },
  rejection: {
    subject: 'Thông báo kết quả ứng tuyển - Frontend Developer',
    content: `Chào bạn,

Cảm ơn bạn đã quan tâm đến vị trí Frontend Developer tại công ty chúng tôi.

Sau khi xem xét cẩn thận, chúng tôi đã quyết định không tiếp tục với đơn ứng tuyển của bạn lúc này. Chúng tôi sẽ lưu hồ sơ của bạn và có thể liên hệ trong tương lai nếu có vị trí phù hợp.

Chúc bạn thành công trong sự nghiệp.

Trân trọng,
HR Team`
  }
}

const handleTemplateChange = (template: string) => {
  if (template && emailTemplates[template]) {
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
    trackOpens: true,
    scheduleSend: false,
    scheduledDate: null
  }
  formRef.value?.resetFields()
}

// Set template data when provided
watch(() => props.template, (newTemplate) => {
  if (newTemplate) {
    formData.value.template = newTemplate.type
    formData.value.subject = newTemplate.subject
    formData.value.content = newTemplate.body
  }
}, { immediate: true })
</script>

<style scoped>
.ant-form-item {
  margin-bottom: 16px;
}
</style>
