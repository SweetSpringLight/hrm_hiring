<template>
  <div class="comments-section">
    <div class="comments-header">
      <a-button type="primary" @click="showCommentModal = true">
        <PlusOutlined />
        Thêm bình luận
      </a-button>
    </div>

    <a-list
      :data-source="comments"
      :loading="loading"
      item-layout="vertical"
    >
      <template #renderItem="{ item }">
        <a-list-item>
          <a-list-item-meta>
            <template #avatar>
              <a-avatar>{{ item.author.charAt(0) }}</a-avatar>
            </template>
            <template #title>
              <div class="comment-header">
                <span class="comment-author">{{ item.author }}</span>
                <span class="comment-time">{{ formatDate(item.createdAt) }}</span>
                <a-tag v-if="item.isPrivate" color="orange" size="small">
                  Riêng tư
                </a-tag>
              </div>
            </template>
          </a-list-item-meta>
          <div class="comment-content">
            {{ item.content }}
          </div>
          <template #actions>
            <a @click="replyToComment(item)">Trả lời</a>
            <a @click="editComment(item)">Chỉnh sửa</a>
            <a @click="deleteComment(item.id)">Xóa</a>
          </template>
        </a-list-item>
      </template>
    </a-list>

    <!-- Add Comment Modal -->
    <CommentModal
      v-model:visible="showCommentModal"
      :candidate-id="candidateId"
      @success="handleCommentAdded"
    />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { Modal, message } from 'ant-design-vue'
import { PlusOutlined } from '@ant-design/icons-vue'
// Modal components will be imported dynamically

interface Props {
  candidateId: string
}

const props = defineProps<Props>()

const loading = ref(false)
const showCommentModal = ref(false)

// Mock data
const comments = ref([
  {
    id: '1',
    content: 'Strong technical skills, good communication. Would recommend for the next round.',
    author: 'HR Manager',
    createdAt: new Date('2024-01-20T10:00:00'),
    isPrivate: false
  },
  {
    id: '2',
    content: 'Excellent Vue.js knowledge and problem-solving abilities. Passed technical interview with flying colors.',
    author: 'Tech Lead',
    createdAt: new Date('2024-01-19T15:30:00'),
    isPrivate: false
  },
  {
    id: '3',
    content: 'Internal note: Salary expectations are within budget range.',
    author: 'HR Manager',
    createdAt: new Date('2024-01-18T09:15:00'),
    isPrivate: true
  }
])

const formatDate = (date: Date) => {
  return new Date(date).toLocaleString('vi-VN')
}

const replyToComment = (comment: any) => {
  message.info('Chức năng trả lời bình luận đang được phát triển')
}

const editComment = (comment: any) => {
  message.info('Chức năng chỉnh sửa bình luận đang được phát triển')
}

const deleteComment = (commentId: string) => {
  Modal.confirm({
    title: 'Xác nhận xóa',
    content: 'Bạn có chắc chắn muốn xóa bình luận này?',
    okType: 'danger',
    onOk: () => {
      message.success('Bình luận đã được xóa!')
    }
  })
}

const handleCommentAdded = () => {
  showCommentModal.value = false
  message.success('Bình luận đã được thêm thành công!')
}
</script>

<style scoped>
.comments-section {
  padding: 0;
}

.comments-header {
  display: flex;
  justify-content: flex-end;
}

.comment-header {
  display: flex;
  align-items: center;
  gap: 8px;
}

.comment-author {
  font-weight: 500;
  color: #262626;
}

.comment-time {
  color: #8c8c8c;
  font-size: 12px;
}

.comment-content {
  color: #595959;
  line-height: 1.6;
  margin: 8px 0;
}
</style>
