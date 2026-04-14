<script setup lang="ts">
import { Lock, User } from '@element-plus/icons-vue'

const router = useRouter()
const loading = ref(false)
const form = reactive({
  username: '',
  password: '',
  confirmPassword: '',
})

const onSubmit = () => {
  if (form.password !== form.confirmPassword) {
    ElMessage.error('两次输入密码不一致')
    return
  }

  loading.value = true
  setTimeout(() => {
    loading.value = false
    ElMessage.success('注册成功（示例）')
    router.push('/login')
  }, 600)
}

const goLogin = () => {
  router.push('/login')
}
</script>

<template>
  <div class="register-page">
    <div class="register-left">
      <div class="illustration-card">
        <h2>创建账号</h2>
        <p>注册后即可使用系统全部功能</p>
      </div>
    </div>

    <div class="register-right">
      <el-card shadow="never" class="register-card">
        <template #header>
          <div class="auth-tabs">
            <span class="tab" @click="goLogin">账号登录</span>
            <span class="tab active">注册账号</span>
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
          <el-form-item label="确认密码">
            <el-input
              v-model="form.confirmPassword"
              type="password"
              show-password
              placeholder="请再次输入密码"
              :prefix-icon="Lock"
              clearable
            />
          </el-form-item>
          <div class="action-row">
            <el-button class="w-full" type="primary" :loading="loading" native-type="submit">注册</el-button>
            <el-button class="w-full" plain @click="goLogin">返回登录</el-button>
          </div>
        </el-form>
      </el-card>
    </div>
  </div>
</template>

<style scoped lang="scss" src="../views.scss"></style>
