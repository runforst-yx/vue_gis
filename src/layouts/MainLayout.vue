<script setup lang="ts">
import { House, MapLocation } from '@element-plus/icons-vue'

const route = useRoute()
const active = computed(() => route.path || '/')
</script>

<template>
  <el-container class="layout-root h-full min-h-screen">
    <el-aside width="220px" class="border-r border-[var(--el-border-color)] bg-[var(--el-bg-color)]">
      <div class="flex h-14 items-center px-4 text-base font-semibold text-[var(--el-text-color-primary)]">
        控制台
      </div>
      <el-menu :router="true" :default-active="active" class="border-none">
        <el-menu-item index="/">
          <el-icon><House /></el-icon>
          <span>首页</span>
        </el-menu-item>
        <el-menu-item index="/map">
          <el-icon><MapLocation /></el-icon>
          <span>Leaflet 地图</span>
        </el-menu-item>
      </el-menu>
    </el-aside>
    <el-container direction="vertical">
      <el-header
        height="56px"
        class="flex items-center border-b border-[var(--el-border-color)] px-4 text-sm text-[var(--el-text-color-regular)]"
      >
        {{ route.meta.title ?? '页面' }}
      </el-header>
      <el-main class="layout-main !p-0">
        <router-view />
      </el-main>
    </el-container>
  </el-container>
</template>

<style scoped lang="scss">
.layout-root {
  :deep(.el-menu) {
    background-color: transparent;
  }
}

.layout-main {
  min-height: calc(100vh - 56px);
}
</style>
