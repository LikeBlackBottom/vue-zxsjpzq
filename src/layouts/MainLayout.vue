<template>
  <div class="common-layout">
    <el-container class="main-container">

      <el-aside width="240px" class="main-sidebar">
        <div class="main-sidebar-header">
          <router-link to="/">
            <img src="/logo.png" alt="Logo" class="logo">
            <span>工具箱首页</span>
          </router-link>
        </div>
        <el-scrollbar>
          <el-menu :default-active="$route.path" router>
            <el-menu-item index="/app/builder">
              <el-icon><Monitor /></el-icon>
              <span>游戏配装器</span>
            </el-menu-item>

            <el-menu-item index="/app/dungeon-selector">
              <el-icon><Grid /></el-icon>
              <span>大秘境装备选择器</span>
            </el-menu-item>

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
      </el-aside>

      <el-main class="main-content">
        <RouterView />
      </el-main>
    </el-container>
  </div>
</template>

<script setup>
import { RouterView } from 'vue-router';
import { Monitor, Cpu, Grid, Histogram } from '@element-plus/icons-vue';
</script>

<style scoped>
.common-layout, .main-container { height: 100vh; }
.main-sidebar {
  background-color: #001529;
  color: #fff;
  display: flex;
  flex-direction: column;
}
.main-sidebar-header {
  padding: 15px 20px;
  text-align: center;
  border-bottom: 1px solid #1d2b3a;
}
.logo { width: 32px; height: 32px; vertical-align: middle; margin-right: 12px; }
.main-sidebar-header span { vertical-align: middle; font-size: 16px; font-weight: bold; }
a { text-decoration: none; color: #fff; }

.el-menu {
  background-color: #001529;
  border-right: none;
}
:deep(.el-menu-item),
:deep(.el-sub-menu__title) {
  background-color: #001529;
  color: rgba(255, 255, 255, 0.65);
}
:deep(.el-menu-item:hover),
:deep(.el-sub-menu__title:hover) {
  background-color: #1890ff !important;
  color: #fff !important;
}
:deep(.el-menu-item.is-active) {
  background-color: #1890ff !important;
  color: #fff !important;
}

.main-sidebar :deep(.el-menu .el-sub-menu .el-menu) {
  background-color: #000c17 !important;
}

.main-sidebar :deep(.el-menu .el-sub-menu .el-menu-item) {
  color: rgba(255, 255, 255, 0.65);
}

.main-sidebar :deep(.el-menu .el-sub-menu .el-menu-item:hover) {
  background-color: #1890ff !important;
  color: #fff !important;
}
.main-sidebar :deep(.el-menu .el-sub-menu .el-menu-item.is-active) {
  background-color: #1890ff !important;
  color: #fff !important;
}

.main-content {
  padding: 0;
  background-color: #f0f2f5;
}
</style>