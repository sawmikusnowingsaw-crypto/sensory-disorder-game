import { createRouter, createWebHashHistory } from 'vue-router'

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/', component: () => import('../views/TitleView.vue') },
    { path: '/hub', component: () => import('../views/HubView.vue') },
    { path: '/tasks', component: () => import('../views/TaskHallView.vue') },
    { path: '/battle', component: () => import('../views/BattleView.vue') },
    { path: '/guidance', component: () => import('../views/GuidanceView.vue') },
    { path: '/guidance/room', component: () => import('../views/GuidanceRoomView.vue') },
    { path: '/shop', component: () => import('../views/ShopView.vue') },
    { path: '/archive', component: () => import('../views/ArchiveView.vue') },
    { path: '/archive/:id', component: () => import('../views/CharacterView.vue') },
    { path: '/dorm', component: () => import('../views/DormView.vue') },
  ],
})

export default router
