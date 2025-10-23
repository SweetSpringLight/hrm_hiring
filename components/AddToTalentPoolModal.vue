<template>
  <a-modal
    :open="visible"
    title="Thêm vào kho tiềm năng"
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
          <a-form-item label="Tên ứng viên" name="fullName">
            <a-input v-model:value="formData.fullName" placeholder="Nhập tên ứng viên" />
          </a-form-item>
        </a-col>

        <a-col :span="12">
          <a-form-item label="Email" name="email">
            <a-input v-model:value="formData.email" placeholder="Nhập email" />
          </a-form-item>
        </a-col>
      </a-row>

      <a-row :gutter="16">
        <a-col :span="12">
          <a-form-item label="Số điện thoại" name="phone">
            <a-input v-model:value="formData.phone" placeholder="Nhập số điện thoại" />
          </a-form-item>
        </a-col>

        <a-col :span="12">
          <a-form-item label="Vị trí quan tâm" name="preferredPosition">
            <a-select v-model:value="formData.preferredPosition" placeholder="Chọn vị trí">
              <a-select-option value="frontend">Frontend Developer</a-select-option>
              <a-select-option value="backend">Backend Developer</a-select-option>
              <a-select-option value="fullstack">Full Stack Developer</a-select-option>
              <a-select-option value="designer">UI/UX Designer</a-select-option>
            </a-select>
          </a-form-item>
        </a-col>
      </a-row>

      <a-row :gutter="16">
        <a-col :span="12">
          <a-form-item label="Mức tiềm năng" name="potentialLevel">
            <a-select v-model:value="formData.potentialLevel" placeholder="Chọn mức tiềm năng">
              <a-select-option value="high">Tiềm năng cao</a-select-option>
              <a-select-option value="medium">Tiềm năng trung bình</a-select-option>
              <a-select-option value="low">Tiềm năng thấp</a-select-option>
            </a-select>
          </a-form-item>
        </a-col>

        <a-col :span="12">
          <a-form-item label="Trạng thái" name="status">
            <a-select v-model:value="formData.status" placeholder="Chọn trạng thái">
              <a-select-option value="active">Đang hoạt động</a-select-option>
              <a-select-option value="passive">Thụ động</a-select-option>
              <a-select-option value="not_interested">Không quan tâm</a-select-option>
            </a-select>
          </a-form-item>
        </a-col>
      </a-row>

      <a-form-item label="Kỹ năng" name="skills">
        <a-select
          v-model:value="formData.skills"
          mode="multiple"
          placeholder="Chọn kỹ năng"
          style="width: 100%"
        >
          <a-select-option value="javascript">JavaScript</a-select-option>
          <a-select-option value="react">React</a-select-option>
          <a-select-option value="vue">Vue.js</a-select-option>
          <a-select-option value="nodejs">Node.js</a-select-option>
          <a-select-option value="python">Python</a-select-option>
          <a-select-option value="java">Java</a-select-option>
        </a-select>
      </a-form-item>

      <a-form-item label="Địa điểm" name="location">
        <a-select v-model:value="formData.location" placeholder="Chọn địa điểm">
          <a-select-option value="hanoi">Hà Nội</a-select-option>
          <a-select-option value="hcm">TP. Hồ Chí Minh</a-select-option>
          <a-select-option value="danang">Đà Nẵng</a-select-option>
          <a-select-option value="remote">Remote</a-select-option>
        </a-select>
      </a-form-item>

      <a-form-item label="Kinh nghiệm" name="experience">
        <a-input-number
          v-model:value="formData.experience"
          :min="0"
          :max="20"
          placeholder="Số năm kinh nghiệm"
          style="width: 100%"
        />
      </a-form-item>

      <a-form-item label="Đánh giá" name="rating">
        <a-rate v-model:value="formData.rating" />
      </a-form-item>

      <a-form-item label="Ghi chú" name="notes">
        <a-textarea
          v-model:value="formData.notes"
          placeholder="Nhập ghi chú về ứng viên..."
          :rows="3"
        />
      </a-form-item>

      <a-form-item label="Nguồn" name="source">
        <a-select v-model:value="formData.source" placeholder="Chọn nguồn">
          <a-select-option value="linkedin">LinkedIn</a-select-option>
          <a-select-option value="website">Website công ty</a-select-option>
          <a-select-option value="referral">Giới thiệu</a-select-option>
          <a-select-option value="job_board">Job board</a-select-option>
          <a-select-option value="other">Khác</a-select-option>
        </a-select>
      </a-form-item>
    </a-form>
  </a-modal>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'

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
  fullName: '',
  email: '',
  phone: '',
  preferredPosition: '',
  potentialLevel: '',
  status: 'active',
  skills: [],
  location: '',
  experience: 0,
  rating: 0,
  notes: '',
  source: ''
})

const rules = {
  fullName: [{ required: true, message: 'Vui lòng nhập tên ứng viên' }],
  email: [
    { required: true, message: 'Vui lòng nhập email' },
    { type: 'email', message: 'Email không hợp lệ' }
  ],
  phone: [{ required: true, message: 'Vui lòng nhập số điện thoại' }],
  preferredPosition: [{ required: true, message: 'Vui lòng chọn vị trí quan tâm' }],
  potentialLevel: [{ required: true, message: 'Vui lòng chọn mức tiềm năng' }],
  status: [{ required: true, message: 'Vui lòng chọn trạng thái' }]
}

const handleSubmit = async () => {
  try {
    await formRef.value.validate()

    // Submit logic here
    console.log('Add to talent pool:', formData.value)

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
