<script setup lang="ts">
import { useAppStore } from '@/stores/app'

const appStore = useAppStore()
</script>

<template>
  <div class="p-6">
    <el-card shadow="never" class="max-w-3xl">
      <template #header>
        <span class="text-base font-medium">首页</span>
      </template>
      <p class="mb-4 text-[var(--el-text-color-regular)]">
        技术栈：Vite、TypeScript、Vue 3、Pinia、Vue Router、Element Plus、Axios、Leaflet、Tailwind
        CSS（入口 <code class="rounded bg-[var(--el-fill-color-light)] px-1">src/styles/main.css</code>）、Less、SCSS、ESLint、Prettier；组件与
        API 由 unplugin 自动导入；路径别名
        <code class="rounded bg-[var(--el-fill-color-light)] px-1">@/</code> 指向
        <code class="rounded bg-[var(--el-fill-color-light)] px-1">src/</code>。
      </p>
      <p class="home-intro">
        本段使用 <span>SCSS 嵌套</span>（当前组件 <code>lang="scss"</code>）。
      </p>
      <p class="mb-4 mt-4 text-[var(--el-text-color-regular)]">
        下方胶囊标签样式来自全局引入的
        <code class="rounded bg-[var(--el-fill-color-light)] px-1">src/styles/demo.less</code>。
      </p>
      <p class="mb-4">
        Pinia 示例标题：
        <span class="font-semibold text-[var(--el-color-primary)]">{{ appStore.title }}</span>
      </p>
      <div class="flex flex-wrap items-center gap-3">
        <el-button type="primary" @click="appStore.setTitle('已更新标题')">更新标题</el-button>
        <span class="demo-less-pill">Less 全局样式</span>
      </div>
    </el-card>
  </div>
</template>

<style scoped lang="scss">
.home-intro {
  margin: 0;
  font-size: 14px;
  color: var(--el-text-color-secondary);

  span {
    font-weight: 600;
    color: var(--el-color-primary);
  }
}
</style>
