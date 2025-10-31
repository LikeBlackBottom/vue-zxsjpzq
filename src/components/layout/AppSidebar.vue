<!-- src/components/layout/AppSidebar.vue (最终修正版) -->
<template>
  <el-scrollbar>
    <el-menu :default-active="$route.path" router>
      <div class="sidebar-header">
        <router-link to="/">
          <img src="/logo.png" alt="Logo" class="logo">
          <span>工具箱首页</span>
        </router-link>
      </div>

      <el-menu-item index="/app/builder">
        <el-icon><Monitor /></el-icon>
        <span>配装主页</span>
      </el-menu-item>

      <!-- 【核心修正】确保 index 路径和文本都正确 -->
      <el-menu-item index="/app/inspector">
        <el-icon><Cpu /></el-icon>
        <span>方案查看与微调</span>
      </el-menu-item>

      <el-sub-menu index="dps-simulators">
        <template #title>
          <el-icon><Histogram /></el-icon>
          <span>木桩模拟器</span>
        </template>
        <el-menu-item index="/app/sim/lingxi" disabled>灵汐阁</el-menu-item>
        <el-menu-item index="/app/sim/fenxiang" disabled>焚香谷</el-menu-item>
        <el-menu-item index="/app/sim/hehaun" disabled>合欢派</el-menu-item>
        <el-menu-item index="/app/sim/guiwang" disabled>鬼王宗</el-menu-item>
        <el-menu-item index="/app/sim/qingyun" disabled>青云门</el-menu-item>
      </el-sub-menu>

    </el-menu>
  </el-scrollbar>
</template>

<script setup>
import { Monitor, Cpu, Grid, Histogram } from '@element-plus/icons-vue';
</script>

<style scoped>
/* ... 样式部分保持不变 ... */
.el-menu { border-right: none; }
.sidebar-header { padding: 20px; text-align: center; border-bottom: 1px solid #eee; }
.logo { width: 40px; height: 40px; vertical-align: middle; margin-right: 10px; }
.sidebar-header span { vertical-align: middle; }
a { text-decoration: none; color: inherit; }
</style>