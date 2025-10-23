import { computed } from 'vue'

export function useStatusHelpers() {
  const statusConfig = {
    applied: { color: 'blue', text: 'Đã nộp' },
    under_review: { color: 'orange', text: 'Đang xem xét' },
    interviewed: { color: 'purple', text: 'Đã phỏng vấn' },
    hired: { color: 'green', text: 'Đã tuyển' },
    rejected: { color: 'red', text: 'Từ chối' },
    withdrawn: { color: 'gray', text: 'Rút đơn' },
    scheduled: { color: 'blue', text: 'Đã lên lịch' },
    completed: { color: 'green', text: 'Hoàn thành' },
    cancelled: { color: 'red', text: 'Đã hủy' },
    rescheduled: { color: 'orange', text: 'Đã dời lịch' },
    sent: { color: 'blue', text: 'Đã gửi' },
    delivered: { color: 'green', text: 'Đã gửi' },
    opened: { color: 'purple', text: 'Đã mở' },
    failed: { color: 'red', text: 'Gửi thất bại' }
  }

  const getStatusColor = (status: string) => {
    return statusConfig[status as keyof typeof statusConfig]?.color || 'default'
  }

  const getStatusText = (status: string) => {
    return statusConfig[status as keyof typeof statusConfig]?.text || status
  }

  const getFileTypeColor = (type: string) => {
    if (type.includes('pdf')) return 'red'
    if (type.includes('image')) return 'green'
    if (type.includes('document') || type.includes('word')) return 'blue'
    return 'default'
  }

  const getFileTypeText = (type: string) => {
    if (type.includes('pdf')) return 'PDF'
    if (type.includes('image')) return 'Image'
    if (type.includes('document') || type.includes('word')) return 'Document'
    return 'File'
  }

  return {
    getStatusColor,
    getStatusText,
    getFileTypeColor,
    getFileTypeText
  }
}
