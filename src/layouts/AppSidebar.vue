<template>
  <el-scrollbar>
    <el-menu :default-active="$route.path" router>
      <div class="sidebar-header">
        <router-link to="/">
          <img src="/logo.png" alt="Logo" class="logo">
          <span>返回首页</span>
        </router-link>
      </div>

      <el-menu-item index="/app/builder">
        <el-icon><Monitor /></el-icon>
        <span>配装主页</span>
      </el-menu-item>

      <el-menu-item index="/app/optimizer">
        <el-icon><Cpu /></el-icon>
        <span>查看与微调</span>
      </el-menu-item>
    </el-menu>
  </el-scrollbar>
</template>

<script setup>
import { Monitor, Cpu } from '@element-plus/icons-vue';
</script>

<style scoped>
.el-menu {
  border-right: none;
}

.sidebar-header {
  padding: 20px;
  text-align: center;
  border-bottom: 1px solid #eee;
}

.logo {
  width: 40px;
  height: 40px;
  vertical-align: middle;
  margin-right: 10px;
}

.sidebar-header span {
  vertical-align: middle;
}

a {
  text-decoration: none;
  color: inherit;
}
</style>