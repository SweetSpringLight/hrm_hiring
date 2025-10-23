<template>
  <a-config-provider :theme="{ hashed: false }">
    <a-layout class="min-h-screen">
    <!-- Sidebar -->
    <a-layout-sider
      v-model:collapsed="collapsed"
      :trigger="null"
      collapsible
      class="sidebar"
      :width="240"
    >
      <div class="logo">
        <h2 v-if="!collapsed">
          HR System
        </h2>
        <h2 v-else>
          HR
        </h2>
      </div>

      <a-menu
        v-model:selectedKeys="selectedKeys"
        v-model:openKeys="openKeys"
        mode="inline"
        theme="dark"
        class="sidebar-menu"
      >
        <a-menu-item key="dashboard">
          <template #icon>
            <DashboardOutlined />
          </template>
          <NuxtLink to="/">Dashboard</NuxtLink>
        </a-menu-item>

        <a-menu-item key="candidates">
          <template #icon>
            <UserOutlined />
          </template>
          <NuxtLink to="/candidates">Danh sách ứng viên</NuxtLink>
        </a-menu-item>

        <a-menu-item key="job-positions">
          <template #icon>
            <AppstoreOutlined />
          </template>
          <NuxtLink to="/job-positions">Vị trí công việc</NuxtLink>
        </a-menu-item>

        <a-menu-item key="interview-schedule">
          <template #icon>
            <CalendarOutlined />
          </template>
          <NuxtLink to="/interviews">Lịch phỏng vấn</NuxtLink>
        </a-menu-item>

        <a-menu-item key="talent-pool">
          <template #icon>
            <TeamOutlined />
          </template>
          <NuxtLink to="/talent-pool">Kho tiềm năng</NuxtLink>
        </a-menu-item>

        <a-menu-item key="reports">
          <template #icon>
            <BarChartOutlined />
          </template>
          <NuxtLink to="/reports">Báo cáo</NuxtLink>
        </a-menu-item>

        <a-menu-item key="settings">
          <template #icon>
            <SettingOutlined />
          </template>
          <NuxtLink to="/settings">Thiết lập</NuxtLink>
        </a-menu-item>
      </a-menu>
    </a-layout-sider>

    <!-- Main Content -->
    <a-layout>
      <!-- Header -->
      <a-layout-header class="header">
        <div class="header-content">
          <div class="header-left">
            <a-button
              type="text"
              @click="collapsed = !collapsed"
              class="trigger"
            >
              <MenuUnfoldOutlined v-if="collapsed" />
              <MenuFoldOutlined v-else />
            </a-button>

            <a-breadcrumb class="breadcrumb">
              <a-breadcrumb-item>
                <HomeOutlined />
              </a-breadcrumb-item>
              <a-breadcrumb-item v-for="item in breadcrumbItems" :key="item.path">
                {{ item.title }}
              </a-breadcrumb-item>
            </a-breadcrumb>
          </div>

          <div class="header-right">
            <a-space>
              <a-badge :count="5" :offset="[10, 0]">
                <a-button type="text" shape="circle">
                  <BellOutlined />
                </a-button>
              </a-badge>

              <a-dropdown>
                <a-button type="text" class="user-button">
                  <a-avatar size="small" class="mr-2">
                    <UserOutlined />
                  </a-avatar>
                  <span>Admin User</span>
                  <DownOutlined class="ml-1" />
                </a-button>
                <template #overlay>
                  <a-menu>
                    <a-menu-item key="profile">
                      <UserOutlined />
                      Hồ sơ
                    </a-menu-item>
                    <a-menu-item key="settings">
                      <SettingOutlined />
                      Cài đặt
                    </a-menu-item>
                    <a-menu-divider />
                    <a-menu-item key="logout">
                      <LogoutOutlined />
                      Đăng xuất
                    </a-menu-item>
                  </a-menu>
                </template>
              </a-dropdown>
            </a-space>
          </div>
        </div>
      </a-layout-header>

      <!-- Content -->
      <a-layout-content class="content">
        <div class="content-wrapper">
          <slot />
        </div>
      </a-layout-content>

      <!-- Footer -->
      <a-layout-footer class="footer">
        <div class="text-center text-gray-500">
          © 2024 HR Management System. All rights reserved.
        </div>
      </a-layout-footer>
    </a-layout>
    </a-layout>
  </a-config-provider>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useRoute } from 'vue-router'
import {
  DashboardOutlined,
  UserOutlined,
  AppstoreOutlined,
  CalendarOutlined,
  TeamOutlined,
  BarChartOutlined,
  SettingOutlined,
  MenuUnfoldOutlined,
  MenuFoldOutlined,
  HomeOutlined,
  BellOutlined,
  DownOutlined,
  LogoutOutlined
} from '@ant-design/icons-vue'

const route = useRoute()
const collapsed = ref(false)
const selectedKeys = ref<string[]>([])
const openKeys = ref<string[]>([])

// Breadcrumb logic
const breadcrumbItems = computed(() => {
  const pathSegments = route.path.split('/').filter(Boolean)
  const items = []

  for (let i = 0; i < pathSegments.length; i++) {
    const path = '/' + pathSegments.slice(0, i + 1).join('/')
    const title = getBreadcrumbTitle(pathSegments[i] || '')
    items.push({ path, title })
  }

  return items
})

function getBreadcrumbTitle(segment: string): string {
  const titles: Record<string, string> = {
    'candidates': 'Danh sách ứng viên',
    'job-positions': 'Vị trí công việc',
    'interviews': 'Lịch phỏng vấn',
    'talent-pool': 'Kho tiềm năng',
    'reports': 'Báo cáo',
    'settings': 'Thiết lập',
    'profile': 'Hồ sơ'
  }
  return titles[segment] || segment
}

// Update selected menu based on route
watch(() => route.path, (newPath) => {
  const pathSegments = newPath.split('/').filter(Boolean)

  if (pathSegments.length > 0) {
    selectedKeys.value = [pathSegments[0] || '']

    // Set open keys for sub-menus
    if (pathSegments[0] === 'reports') {
      openKeys.value = ['reports']
    }
  }
}, { immediate: true })
</script>

<style scoped>
.sidebar {
  background: #001529;
}

.logo {
  height: 64px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-bottom: 1px solid #002140;
}
.logo h2 {
  color: #fff;
  margin: 0;
  text-align: center;
}
.sidebar-menu {
  border-right: 0;
}

.header {
  background: #fff;
  padding: 0;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.header-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 100%;
  padding: 0 24px;
}

.header-left {
  display: flex;
  align-items: center;
}

.trigger {
  font-size: 18px;
  margin-right: 16px;
}

.breadcrumb {
  margin: 0;
}

.header-right {
  display: flex;
  align-items: center;
}

.user-button {
  display: flex;
  align-items: center;
  padding: 0 12px;
  height: 40px;
}

.content {
  margin: 16px 8px;
  padding: 16px;
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.content-wrapper {
  min-height: calc(100vh - 200px);
}

.footer {
  background: #f0f2f5;
  text-align: center;
  padding: 16px 24px;
}

/* Responsive */
@media (max-width: 768px) {
  .header-content {
    padding: 0 16px;
  }

  .content {
    margin: 16px 8px;
    padding: 16px;
  }

  .breadcrumb {
    display: none;
  }
}
</style>
