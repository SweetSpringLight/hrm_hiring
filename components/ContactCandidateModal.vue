<template>
  <a-modal
    v-model:visible="visible"
    title="Liên hệ ứng viên"
    width="700px"
    @ok="handleSend"
    @cancel="handleCancel"
  >
    <a-form layout="vertical" ref="formRef" :model="formData" :rules="rules">
      <a-form-item label="Phương thức" name="method">
        <a-radio-group v-model:value="formData.method">
          <a-radio value="email">Email</a-radio>
          <a-radio value="phone">Điện thoại</a-radio>
          <a-radio value="sms">SMS</a-radio>
        </a-radio-group>
      </a-form-item>

      <a-form-item v-if="formData.method==='email'" label="Chủ đề" name="subject">
        <a-input v-model:value="formData.subject" placeholder="Nhập chủ đề" />
      </a-form-item>

      <a-form-item v-if="formData.method==='email'" label="Nội dung" name="content">
        <a-textarea v-model:value="formData.content" :rows="6" placeholder="Nhập nội dung email" />
      </a-form-item>

      <a-alert v-if="formData.method!=='email'" type="info" show-icon>
        <template #message>
          Vui lòng liên hệ ứng viên qua {{ formData.method==='phone' ? 'điện thoại' : 'SMS' }} theo quy trình nội bộ.
        </template>
      </a-alert>
    </a-form>
  </a-modal>
</template>

<script setup lang="ts">
import { ref } from 'vue'

interface Props { visible: boolean; candidateId: string }
interface Emits { (e:'update:visible', v:boolean):void; (e:'success'):void }

const props = defineProps<Props>()
const emit = defineEmits<Emits>()

const formRef = ref()
const formData = ref({ method: 'email', subject: '', content: '' })
const rules = {
  subject: [{ required: true, message: 'Vui lòng nhập chủ đề', trigger: 'blur' }],
  content: [{ required: true, message: 'Vui lòng nhập nội dung', trigger: 'blur' }]
}

const handleSend = async () => {
  if (formData.value.method === 'email') {
    await formRef.value.validate()
    console.log('Send email to candidate', props.candidateId, formData.value)
  }
  emit('success')
  handleCancel()
}

const handleCancel = () => {
  emit('update:visible', false)
  formRef.value?.resetFields()
}
</script>

<style scoped>
</style>

