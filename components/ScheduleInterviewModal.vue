<template>
  <a-modal
    :open="visible"
    title="Đặt lịch phỏng vấn"
    width="800px"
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
      <a-row :gutter="16">
        <a-col :span="12">
          <a-form-item label="Ứng viên" name="candidateId">
            <a-select
              v-model:value="formData.candidateId"
              placeholder="Chọn ứng viên"
              show-search
              :filter-option="filterOption"
            >
              <a-select-option
                v-for="candidate in candidates"
                :key="candidate.id"
                :value="candidate.id"
              >
                {{ candidate.name }}
              </a-select-option>
            </a-select>
          </a-form-item>
        </a-col>

        <a-col :span="12">
          <a-form-item label="Loại phỏng vấn" name="type">
            <a-select v-model:value="formData.type" placeholder="Chọn loại phỏng vấn">
              <a-select-option value="phone">Phone Interview</a-select-option>
              <a-select-option value="video">Video Interview</a-select-option>
              <a-select-option value="technical">Technical Interview</a-select-option>
              <a-select-option value="final">Final Interview</a-select-option>
            </a-select>
          </a-form-item>
        </a-col>
      </a-row>

      <a-row :gutter="16">
        <a-col :span="12">
          <a-form-item label="Ngày phỏng vấn" name="scheduledDate">
            <a-date-picker
              v-model:value="formData.scheduledDate"
              style="width: 100%"
              :disabled-date="disabledDate"
            />
          </a-form-item>
        </a-col>

        <a-col :span="12">
          <a-form-item label="Thời gian" name="scheduledTime">
            <a-time-picker
              v-model:value="formData.scheduledTime"
              style="width: 100%"
              format="HH:mm"
            />
          </a-form-item>
        </a-col>
      </a-row>

      <a-row :gutter="16">
        <a-col :span="12">
          <a-form-item label="Thời lượng" name="duration">
            <a-select v-model:value="formData.duration" placeholder="Chọn thời lượng">
              <a-select-option value="30">30 phút</a-select-option>
              <a-select-option value="60">1 giờ</a-select-option>
              <a-select-option value="90">1.5 giờ</a-select-option>
              <a-select-option value="120">2 giờ</a-select-option>
            </a-select>
          </a-form-item>
        </a-col>

        <a-col :span="12">
          <a-form-item label="Phòng họp" name="meetingRoom">
            <a-select v-model:value="formData.meetingRoom" placeholder="Chọn phòng họp">
              <a-select-option value="room1">Phòng họp 1</a-select-option>
              <a-select-option value="room2">Phòng họp 2</a-select-option>
              <a-select-option value="room3">Phòng họp 3</a-select-option>
              <a-select-option value="virtual">Virtual Meeting</a-select-option>
            </a-select>
          </a-form-item>
        </a-col>
      </a-row>

      <a-form-item label="Người phỏng vấn" name="interviewers">
        <a-select
          v-model:value="formData.interviewers"
          mode="multiple"
          placeholder="Chọn người phỏng vấn"
          style="width: 100%"
        >
          <a-select-option
            v-for="interviewer in interviewers"
            :key="interviewer.id"
            :value="interviewer.id"
          >
            {{ interviewer.name }}
          </a-select-option>
        </a-select>
      </a-form-item>

      <a-form-item label="Ghi chú" name="notes">
        <a-textarea
          v-model:value="formData.notes"
          placeholder="Nhập ghi chú cho cuộc phỏng vấn..."
          :rows="3"
        />
      </a-form-item>

      <a-form-item label="Gửi thông báo" name="sendNotification">
        <a-checkbox-group v-model:value="formData.sendNotification">
          <a-checkbox value="email">Email</a-checkbox>
          <a-checkbox value="sms">SMS</a-checkbox>
          <a-checkbox value="calendar">Calendar Invite</a-checkbox>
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
}

interface Emits {
  (e: 'update:visible', value: boolean): void
  (e: 'success'): void
}

const props = defineProps<Props>()
const emit = defineEmits<Emits>()

const formRef = ref()
const formData = ref({
  candidateId: '',
  type: '',
  scheduledDate: null,
  scheduledTime: null,
  duration: 60,
  meetingRoom: '',
  interviewers: [],
  notes: '',
  sendNotification: ['email']
})

const rules = {
  candidateId: [{ required: true, message: 'Vui lòng chọn ứng viên' }],
  type: [{ required: true, message: 'Vui lòng chọn loại phỏng vấn' }],
  scheduledDate: [{ required: true, message: 'Vui lòng chọn ngày phỏng vấn' }],
  scheduledTime: [{ required: true, message: 'Vui lòng chọn thời gian' }],
  duration: [{ required: true, message: 'Vui lòng chọn thời lượng' }],
  interviewers: [{ required: true, message: 'Vui lòng chọn người phỏng vấn' }]
}

// Mock data
const candidates = ref([
  { id: 1, name: 'Nguyễn Văn A' },
  { id: 2, name: 'Trần Thị B' },
  { id: 3, name: 'Lê Văn C' }
])

const interviewers = ref([
  { id: 1, name: 'John Doe' },
  { id: 2, name: 'Jane Smith' },
  { id: 3, name: 'Mike Wilson' }
])

const filterOption = (input: string, option: any) => {
  return option.children.toLowerCase().indexOf(input.toLowerCase()) >= 0
}

const disabledDate = (current: any) => {
  return current && current < dayjs().startOf('day')
}

const handleSubmit = async () => {
  try {
    await formRef.value.validate()

    // Submit logic here
    console.log('Schedule interview:', formData.value)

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
