<template>
  <div class="form-section" :class="className">
    <div v-if="title" class="section-header">
      <h3>{{ title }}</h3>
      <div v-if="$slots.actions" class="section-actions">
        <slot name="actions" />
      </div>
    </div>
    <div class="section-content">
      <slot />
    </div>
  </div>
</template>

<script setup lang="ts">
interface Props {
  title?: string
  className?: string
}

withDefaults(defineProps<Props>(), {
  title: '',
  className: ''
})
</script>

<style scoped>
.form-section {
  margin-bottom: 24px;
  padding: 16px;
  border: 1px solid #f0f0f0;
  border-radius: 8px;
  background-color: #fafafa;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.section-header h3 {
  margin: 0;
  font-size: 16px;
  font-weight: 600;
  color: #262626;
}

.section-actions {
  display: flex;
  gap: 8px;
}

.section-content {
  /* Content styles */
}

/* Responsive */
@media (max-width: 768px) {
  .form-section {
    padding: 12px;
  }

  .section-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
  }
}
</style>
