<template>
  <a-modal
    v-model:open="visible"
    title="Thêm đánh giá"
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
      <a-form-item label="Người đánh giá" name="evaluator">
        <a-input v-model:value="formData.evaluator" placeholder="Nhập tên người đánh giá" />
      </a-form-item>

      <a-form-item label="Danh mục" name="category">
        <a-select v-model:value="formData.category" placeholder="Chọn danh mục">
          <a-select-option value="Overall">Tổng quan</a-select-option>
          <a-select-option value="Technical">Kỹ thuật</a-select-option>
          <a-select-option value="Communication">Giao tiếp</a-select-option>
          <a-select-option value="Teamwork">Làm việc nhóm</a-select-option>
          <a-select-option value="Problem Solving">Giải quyết vấn đề</a-select-option>
        </a-select>
      </a-form-item>

      <a-form-item label="Điểm đánh giá" name="score">
        <a-rate v-model:value="formData.score" :count="5" />
      </a-form-item>

      <a-form-item label="Điểm mạnh" name="strengths">
        <a-select
          v-model:value="formData.strengths"
          mode="tags"
          placeholder="Nhập điểm mạnh"
          style="width: 100%"
        >
          <a-select-option value="Strong technical skills">Kỹ năng kỹ thuật tốt</a-select-option>
          <a-select-option value="Good communication">Giao tiếp tốt</a-select-option>
          <a-select-option value="Problem solving">Giải quyết vấn đề</a-select-option>
          <a-select-option value="Team player">Làm việc nhóm tốt</a-select-option>
        </a-select>
      </a-form-item>

      <a-form-item label="Điểm cần cải thiện" name="weaknesses">
        <a-select
          v-model:value="formData.weaknesses"
          mode="tags"
          placeholder="Nhập điểm cần cải thiện"
          style="width: 100%"
        >
          <a-select-option value="Limited experience">Kinh nghiệm hạn chế</a-select-option>
          <a-select-option value="Presentation skills">Kỹ năng thuyết trình</a-select-option>
          <a-select-option value="Time management">Quản lý thời gian</a-select-option>
        </a-select>
      </a-form-item>

      <a-form-item label="Nhận xét" name="comments">
        <a-textarea
          v-model:value="formData.comments"
          placeholder="Nhập nhận xét chi tiết"
          :rows="4"
        />
      </a-form-item>
    </a-form>
  </a-modal>
</template>

<script setup lang="ts">
interface Props {
  visible: boolean
  candidateId: string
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
  evaluator: '',
  category: '',
  score: 0,
  strengths: [],
  weaknesses: [],
  comments: ''
})

const rules = {
  evaluator: [
    { required: true, message: 'Vui lòng nhập tên người đánh giá', trigger: 'blur' }
  ],
  category: [
    { required: true, message: 'Vui lòng chọn danh mục', trigger: 'change' }
  ],
  score: [
    { required: true, message: 'Vui lòng đánh giá điểm', trigger: 'change' }
  ],
  comments: [
    { required: true, message: 'Vui lòng nhập nhận xét', trigger: 'blur' }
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

    // TODO: Implement evaluation creation
    console.log('Creating evaluation:', formData.value)

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))

    message.success('Đánh giá đã được thêm thành công!')
    emit('success')
    handleCancel()

  } catch (error) {
    console.error('Error creating evaluation:', error)
    message.error('Có lỗi xảy ra khi thêm đánh giá')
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
    evaluator: '',
    category: '',
    score: 0,
    strengths: [],
    weaknesses: [],
    comments: ''
  }
  formRef.value?.resetFields()
}
</script>

<style scoped>
.ant-form-item {
  margin-bottom: 16px;
}
</style>
