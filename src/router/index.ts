import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      component: () => import('@/layouts/MainLayout.vue'),
      children: [
        {
          path: '',
          name: 'home',
          meta: { title: '首页' },
          component: () => import('@/views/HomeView.vue'),
        },
        {
          path: 'map',
          name: 'map',
          meta: { title: 'Leaflet 地图' },
          component: () => import('@/views/MapView.vue'),
        },
      ],
    },
  ],
})

export default router
