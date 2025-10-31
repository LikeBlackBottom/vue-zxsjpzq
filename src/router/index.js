import { createRouter, createWebHistory } from 'vue-router'
import MainLayout from '@/layouts/MainLayout.vue'
import EntryView from '@/views/EntryView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'entry',
      component: EntryView,
    },
    {
      path: '/app',
      component: MainLayout,
      children: [
        {
          path: 'builder',
          name: 'builder',
          component: () => import('@/views/BuilderView.vue')
        },
        {
          path: 'dungeon-selector',
          name: 'dungeon-selector',
          component: () => import('@/views/DungeonSelectorView.vue')
        },
        {
          path: 'inspector',
          name: 'inspector',
          component: () => import('@/views/InspectorView.vue')
        },
        {
          path: '',
          redirect: { name: 'builder' },
        }
      ]
    }
  ]
})

export default router