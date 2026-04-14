<script setup lang="ts">
import { Lock, User } from '@element-plus/icons-vue'

const router = useRouter()
const loading = ref(false)
const form = reactive({
  username: '',
  password: '',
  remember: false,
})

const onSubmit = () => {
  loading.value = true
  setTimeout(() => {
    loading.value = false
    ElMessage.success('登录成功（示例）')
  }, 600)
}

const goRegister = () => {
  router.push('/register')
}
</script>

<template>
  <div class="login-page">
    <div class="login-left">
      <div class="illustration-card">
        <h2>欢迎回来</h2>
        <p>请使用账号密码登录系统</p>
      </div>
    </div>

    <div class="login-right">
      <el-card shadow="never" class="login-card">
        <template #header>
          <div class="auth-tabs">
            <span class="tab active">账号登录</span>
            <span class="tab" @click="goRegister">注册账号</span>
          </div>
        </template>
        <el-form label-position="top" :model="form" @submit.prevent="onSubmit">
          <el-form-item label="账号">
            <el-input v-model="form.username" placeholder="请输入账号" :prefix-icon="User" clearable />
          </el-form-item>
          <el-form-item label="密码">
            <el-input
              v-model="form.password"
              type="password"
              show-password
              placeholder="请输入密码"
              :prefix-icon="Lock"
              clearable
            />
          </el-form-item>
          <div class="row-between">
            <el-checkbox v-model="form.remember">记住我</el-checkbox>
            <el-link type="primary" :underline="false">忘记密码</el-link>
          </div>
          <div class="action-row">
            <el-button class="w-full" type="primary" :loading="loading" native-type="submit">登录</el-button>
            <el-button class="w-full" plain @click="goRegister">注册</el-button>
          </div>
        </el-form>
      </el-card>
    </div>
  </div>
</template>

<style scoped lang="scss" src="../views.scss"></style>
