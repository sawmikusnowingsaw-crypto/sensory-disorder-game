<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import ScreenHeader from '../components/ScreenHeader.vue'
import { characters } from '../data/characters'
const route = useRoute()
const person = computed(() => characters.find(item => item.id === route.params.id) || characters[0])
</script>

<template>
  <section class="screen content-screen">
    <ScreenHeader :title="person.name" :subtitle="`${person.grade}级 ${person.role} · 个人档案`" />
    <div class="profile-hero"><div class="portrait-placeholder small"><span>{{ person.name.slice(0,1) }}</span></div><div><p>好感度 / 信任度</p><b>{{ person.relation }} / 100</b><progress :value="person.relation" max="100"></progress></div></div>
    <div class="profile-actions"><button>个人特殊事件</button><button>事件回顾</button><button>送礼</button><button>交谈</button></div>
    <div class="record-panel"><p class="eyebrow">PROFILE NOTE</p><p>角色资料与事件文案由独立数据文件载入，此处为界面占位，不写死剧情。</p></div>
  </section>
</template>
