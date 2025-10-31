<!-- src/components/layout/AppBuilderSidebar.vue (最终修复版) -->
<template>
  <el-scrollbar>
    <el-menu :default-active="activeSlot" @select="handleSelect">

      <el-sub-menu index="equipment-group">
        <template #title><el-icon><Suitcase /></el-icon><span>装备</span></template>
        <el-menu-item v-for="slot in equipmentSlots" :key="slot.key" :index="slot.key">
          <el-icon><component :is="equippedItems[slot.key] ? 'SuccessFilled' : 'Menu'" /></el-icon>
          <span>{{ slot.name }}</span>
        </el-menu-item>
      </el-sub-menu>

      <el-sub-menu index="star-souls-group">
        <template #title><el-icon><StarFilled /></el-icon><span>星魄</span></template>
        <el-menu-item v-for="slot in starSoulSlots" :key="slot.key" :index="slot.key">
          <el-icon><component :is="equippedItems[slot.key] ? 'SuccessFilled' : 'Menu'" /></el-icon>
          <span>{{ slot.name }}</span>
        </el-menu-item>
      </el-sub-menu>

      <el-sub-menu index="mixin-group">
        <template #title><el-icon><MagicStick /></el-icon><span>混元</span></template>
        <el-menu-item v-for="slot in mixinSlots" :key="slot.key" :index="slot.key">
          <el-icon><component :is="equippedItems[slot.key] ? 'SuccessFilled' : 'Menu'" /></el-icon>
          <span>{{ slot.name }}</span>
        </el-menu-item>
      </el-sub-menu>

      <el-sub-menu index="artifact-group">
        <template #title><el-icon><Box /></el-icon><span>法宝</span></template>
        <el-menu-item v-for="slot in artifactSlots" :key="slot.key" :index="slot.key">
          <el-icon><component :is="equippedItems[slot.key] ? 'SuccessFilled' : 'Menu'" /></el-icon>
          <span>{{ slot.name }}</span>
        </el-menu-item>
      </el-sub-menu>

      <!-- 使用 v-for 循环渲染独立的菜单项 -->
      <el-menu-item v-for="slot in legacySlots" :key="slot.key" :index="slot.key">
        <el-icon><component :is="getLegacyIcon(slot.key)" /></el-icon>
        <span>{{ slot.name }}</span>
      </el-menu-item>

    </el-menu>
  </el-scrollbar>
</template>

<script setup>
import { ref, computed } from 'vue';
import { storeToRefs } from 'pinia';
import { useCharacterStore } from '@/stores/character.js';
import { SLOTS } from '@/data/constants.js';
import {
  StarFilled, Suitcase, MagicStick, Box, SuccessFilled, Menu,
  PriceTag, FirstAidKit, Reading // 确保这些图标被导入
} from '@element-plus/icons-vue';

const characterStore = useCharacterStore();
const { equippedItems } = storeToRefs(characterStore);
const activeSlot = ref(null);
const emit = defineEmits(['slot-selected']);

// 将数据处理逻辑从模板中移到脚本中
const equipmentSlots = computed(() => Object.values(SLOTS).filter(s => s.type === 'equipment'));
const starSoulSlots = computed(() => Object.values(SLOTS).filter(s => s.type === 'star_soul' || s.type === 'main_star_soul'));
const mixinSlots = computed(() => Object.values(SLOTS).filter(s => s.type === 'mixin'));
const artifactSlots = computed(() => Object.values(SLOTS).filter(s => s.type === 'artifact'));
const legacySlots = computed(() => Object.values(SLOTS).filter(s => ['effect', 'infusion', 'book'].includes(s.type)));

// 新增一个函数，用于根据 key 返回不同的图标组件
function getLegacyIcon(key) {
  if (key === 'effect') return PriceTag;
  if (key === 'infusion') return FirstAidKit;
  if (key === 'book') return Reading;
  return Menu; // 默认图标
}

function handleSelect(slotKey) {
  if (slotKey.includes('-group')) return;
  activeSlot.value = slotKey;
  emit('slot-selected', slotKey);
}
</script>

<style scoped>
.el-menu { border-right: none; }
</style>