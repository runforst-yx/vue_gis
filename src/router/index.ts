import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/login',
      name: 'login',
      meta: { title: '登录' },
      component: () => import('@/views/Login/LoginView.vue'),
    },
    {
      path: '/register',
      name: 'register',
      meta: { title: '注册' },
      component: () => import('@/views/Login/RegisterView.vue'),
    },
    {
      path: '/',
      component: () => import('@/layouts/MainLayout.vue'),
      children: [
        {
          path: '',
          name: 'home',
          meta: { title: '首页' },
          component: () => import('@/views/Content/Main/HomeView.vue'),
        },
        {
          path: 'map',
          name: 'map',
          meta: { title: 'Leaflet 地图' },
          component: () => import('@/views/Content/Map/MapView.vue'),
        },
      ],
    },
  ],
})

export default router
