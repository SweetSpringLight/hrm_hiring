<template>
  <a-modal
    v-model:open="visible"
    title="Đặt lịch phỏng vấn"
    width="600px"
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
      <a-form-item label="Loại sự kiện" name="type">
        <a-select v-model:value="formData.type" placeholder="Chọn loại sự kiện">
          <a-select-option value="interview">Phỏng vấn</a-select-option>
          <a-select-option value="meeting">Họp</a-select-option>
          <a-select-option value="call">Cuộc gọi</a-select-option>
        </a-select>
      </a-form-item>

      <a-form-item label="Tiêu đề" name="title">
        <a-input v-model:value="formData.title" placeholder="Nhập tiêu đề" />
      </a-form-item>

      <a-row :gutter="16">
        <a-col :span="12">
          <a-form-item label="Ngày" name="date">
            <a-date-picker
              v-model:value="formData.date"
              style="width: 100%"
              placeholder="Chọn ngày"
            />
          </a-form-item>
        </a-col>
        <a-col :span="12">
          <a-form-item label="Thời gian" name="time">
            <a-time-picker
              v-model:value="formData.time"
              style="width: 100%"
              placeholder="Chọn thời gian"
              format="HH:mm"
            />
          </a-form-item>
        </a-col>
      </a-row>

      <a-form-item label="Thời lượng (phút)" name="duration">
        <a-select v-model:value="formData.duration" placeholder="Chọn thời lượng">
          <a-select-option value="30">30 phút</a-select-option>
          <a-select-option value="60">1 giờ</a-select-option>
          <a-select-option value="90">1.5 giờ</a-select-option>
          <a-select-option value="120">2 giờ</a-select-option>
        </a-select>
      </a-form-item>

      <a-form-item label="Địa điểm" name="location">
        <a-input v-model:value="formData.location" placeholder="Nhập địa điểm" />
      </a-form-item>

      <a-form-item label="Người tham gia" name="attendees">
        <a-select
          v-model:value="formData.attendees"
          mode="multiple"
          placeholder="Chọn người tham gia"
          style="width: 100%"
        >
          <a-select-option value="hr-manager">HR Manager</a-select-option>
          <a-select-option value="tech-lead">Tech Lead</a-select-option>
          <a-select-option value="cto">CTO</a-select-option>
          <a-select-option value="team-lead">Team Lead</a-select-option>
        </a-select>
      </a-form-item>

      <a-form-item label="Mô tả" name="description">
        <a-textarea
          v-model:value="formData.description"
          placeholder="Nhập mô tả"
          :rows="3"
        />
      </a-form-item>

      <a-form-item label="Gửi lời mời">
        <a-switch v-model:checked="formData.sendInvite" />
        <span class="ml-2 text-gray-500">
          Gửi email mời cho tất cả người tham gia
        </span>
      </a-form-item>
    </a-form>
  </a-modal>
</template>

<script setup lang="ts">
interface Props {
  visible: boolean
  candidateId?: string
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
  type: 'interview',
  title: '',
  date: null,
  time: null,
  duration: 60,
  location: '',
  attendees: [],
  description: '',
  sendInvite: true
})

const rules = {
  type: [
    { required: true, message: 'Vui lòng chọn loại sự kiện', trigger: 'change' }
  ],
  title: [
    { required: true, message: 'Vui lòng nhập tiêu đề', trigger: 'blur' }
  ],
  date: [
    { required: true, message: 'Vui lòng chọn ngày', trigger: 'change' }
  ],
  time: [
    { required: true, message: 'Vui lòng chọn thời gian', trigger: 'change' }
  ],
  duration: [
    { required: true, message: 'Vui lòng chọn thời lượng', trigger: 'change' }
  ],
  location: [
    { required: true, message: 'Vui lòng nhập địa điểm', trigger: 'blur' }
  ],
  attendees: [
    { required: true, message: 'Vui lòng chọn người tham gia', trigger: 'change' }
  ]
}

const visible = computed({
  get: () => props.visible,
  set: (value) => emit('update:visible', value)
})

const handleSubmit = async () => {
  try {
    await formRef.value.validate()
    loading.value = true

    // TODO: Implement schedule creation
    console.log('Creating schedule:', formData.value)

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))

    message.success('Đặt lịch thành công!')
    emit('success')
    handleCancel()

  } catch (error) {
    console.error('Error creating schedule:', error)
    message.error('Có lỗi xảy ra khi đặt lịch')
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
    type: 'interview',
    title: '',
    date: null,
    time: null,
    duration: 60,
    location: '',
    attendees: [],
    description: '',
    sendInvite: true
  }
  formRef.value?.resetFields()
}

// Set default title when candidate is provided
watch(() => props.candidate, (newCandidate) => {
  if (newCandidate && !formData.value.title) {
    formData.value.title = `Phỏng vấn - ${newCandidate.personalInfo.fullName}`
  }
}, { immediate: true })
</script>

<style scoped>
.ant-form-item {
  margin-bottom: 16px;
}
</style>
