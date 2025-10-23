<template>
  <a-modal
    :open="visible"
    title="Dời lịch phỏng vấn"
    width="600px"
    @ok="handleSubmit"
    @cancel="handleCancel"
    @update:open="emit('update:visible', $event)"
  >
    <a-form
      ref="formRef"
      :model="formData"
      :rules="rules"
      layout="vertical"
    >
      <a-form-item label="Ngày mới" name="newDate">
        <a-date-picker
          v-model:value="formData.newDate"
          style="width: 100%"
          :disabled-date="disabledDate"
        />
      </a-form-item>

      <a-form-item label="Thời gian mới" name="newTime">
        <a-time-picker
          v-model:value="formData.newTime"
          style="width: 100%"
          format="HH:mm"
        />
      </a-form-item>

      <a-form-item label="Lý do dời lịch" name="reason">
        <a-select v-model:value="formData.reason" placeholder="Chọn lý do">
          <a-select-option value="candidate_request">Ứng viên yêu cầu</a-select-option>
          <a-select-option value="interviewer_unavailable">Người phỏng vấn không có mặt</a-select-option>
          <a-select-option value="technical_issue">Vấn đề kỹ thuật</a-select-option>
          <a-select-option value="emergency">Tình huống khẩn cấp</a-select-option>
          <a-select-option value="other">Khác</a-select-option>
        </a-select>
      </a-form-item>

      <a-form-item label="Ghi chú" name="notes">
        <a-textarea
          v-model:value="formData.notes"
          placeholder="Nhập ghi chú về việc dời lịch..."
          :rows="3"
        />
      </a-form-item>

      <a-form-item label="Thông báo" name="notify">
        <a-checkbox-group v-model:value="formData.notify">
          <a-checkbox value="candidate">Thông báo ứng viên</a-checkbox>
          <a-checkbox value="interviewers">Thông báo người phỏng vấn</a-checkbox>
          <a-checkbox value="hr">Thông báo HR</a-checkbox>
        </a-checkbox-group>
      </a-form-item>
    </a-form>
  </a-modal>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import dayjs from 'dayjs'

interface Props {
  visible: boolean
  interviewId: string
}

interface Emits {
  (e: 'update:visible', value: boolean): void
  (e: 'success'): void
}

const props = defineProps<Props>()
const emit = defineEmits<Emits>()

const formRef = ref()
const formData = ref({
  newDate: null,
  newTime: null,
  reason: '',
  notes: '',
  notify: ['candidate', 'interviewers']
})

const rules = {
  newDate: [{ required: true, message: 'Vui lòng chọn ngày mới' }],
  newTime: [{ required: true, message: 'Vui lòng chọn thời gian mới' }],
  reason: [{ required: true, message: 'Vui lòng chọn lý do dời lịch' }]
}

const disabledDate = (current: any) => {
  return current && current < dayjs().startOf('day')
}

const handleSubmit = async () => {
  try {
    await formRef.value.validate()

    // Submit logic here
    console.log('Reschedule interview:', formData.value)

    emit('success')
    handleCancel()
  } catch (error) {
    console.error('Validation failed:', error)
  }
}

const handleCancel = () => {
  emit('update:visible', false)
  formRef.value?.resetFields()
}

// Watch for visible changes to reset form
watch(() => props.visible, (newVal) => {
  if (!newVal) {
    formRef.value?.resetFields()
  }
})
</script>

<style scoped>
/* Add any specific styles if needed */
</style>
