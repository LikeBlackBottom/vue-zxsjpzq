<!-- HTML 结构部分 -->
<template>
  <div class="entry-container cyberpunk">
    <div class="content-box">
      <!-- 头部信息 -->
      <header class="entry-header">
        <img src="/logo.png" alt="Logo" class="main-logo" />
        <h1 class="main-title">欢迎进入：诛仙世界-黑皮计算中心</h1>
        <div class="developer-info">
          <p>为了好好玩诛仙的黑皮男大开发者：</p>
          <p class="gamer-ids">
            <span>世外ID：比较喜欢黑皮公零</span>
            <span class="divider">|</span>
            <span>风华ID：很很喜欢黑皮公零</span>
          </p>
          <p>
            意见反馈，BUG修改，请在游戏内给我发邮件，或发送电子邮件至：
            <a href="mailto:houqing2580@gmail.com" class="email-link">houqing2580@gmail.com</a>
          </p>
        </div>
      </header>

      <!-- 鸣谢人员列表 -->
      <main class="credits-section">
        <h2>特别鸣谢</h2>
        <div class="credits-grid">
          <el-card v-for="credit in CREDITS" :key="credit.name" shadow="hover" class="credit-card">
            <div class="credit-content">
              <img :src="credit.avatar" :alt="credit.name" class="credit-avatar">
              <div class="credit-info">
                <h3>{{ credit.name }}</h3>
                <p>{{ credit.description }}</p>
              </div>
            </div>
            <a :href="credit.url" target="_blank" rel="noopener noreferrer" v-if="credit.url !== '#'">
              <el-button type="primary" plain class="visit-button">访问主页</el-button>
            </a>
          </el-card>
        </div>
      </main>

      <!-- 底部进入按钮 -->
      <footer class="entry-footer">
        <el-button type="primary" size="large" round @click="goToApp" class="enter-button">
          进入计算器
          <el-icon class="el-icon--right"><ArrowRightBold /></el-icon>
        </el-button>
      </footer>
    </div>

    <!-- 冲击感巨幅广告弹窗 -->
    <el-dialog
      v-model="dialogVisible"
      title=""
      width="85vw"
      :before-close="handleClose"
      append-to-body
      center
      class="sponsor-dialog impact-dialog"
      :show-close="false"
    >
      <div class="sponsor-popup-content">
        <a :href="sponsorUrl" target="_blank" @click="dialogVisible = false">
          <img src="/sponsors/zhuxian-ad.png" alt="Sponsor AD" class="sponsor-popup-image" />
        </a>
        <el-button @click="dialogVisible = false" class="close-on-image" circle :icon="CloseBold" />
      </div>
    </el-dialog>
  </div>
</template>

<!-- JS 逻辑部分 -->
<script setup>
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { ArrowRightBold, CloseBold } from '@element-plus/icons-vue';
import { CREDITS } from '@/data/credits.js';

const router = useRouter();
const dialogVisible = ref(false);
const sponsorUrl = 'https://www.bilibili.com/video/BV1MZ81zKEJn/?spm_id_from=333.337.search-card.all.click';

onMounted(() => {
  if (!sessionStorage.getItem('adShown')) {
    setTimeout(() => {
      dialogVisible.value = true;
      sessionStorage.setItem('adShown', 'true');
    }, 1000);
  }
});

const handleClose = (done) => {
  dialogVisible.value = false;
  done();
};

const goToApp = () => {
  router.push('/app/builder');
};
</script>

<!-- CSS 样式部分: 科技蓝主题 -->
<style scoped>
/* --- 科技蓝主题变量 --- */
:root, .cyberpunk {
  --cyber-bg: #010c1f; /* 深邃星际蓝 */
  --cyber-primary: #00bfff; /* 亮天蓝色 (DeepSkyBlue) */
  --cyber-secondary: #00e5ff; /* 亮青色 (类似电光蓝) */
  --cyber-text: #e0f0ff; /* 带有蓝调的亮白色 */
  --cyber-text-dim: #8cb0d9; /* 暗淡的灰蓝色 */
  --cyber-border: rgba(0, 191, 255, 0.4);
  --cyber-glow: 0 0 4px rgba(0, 229, 255, 0.8), 0 0 8px rgba(0, 191, 255, 0.6);
}

/* --- 整体布局与科技蓝主题 --- */
.entry-container {
  display: flex;
  justify-content: center;
  align-items: flex-start;
  min-height: 100vh;
  padding: 60px 20px;
  background-color: var(--cyber-bg);
  /* 使用更细、更暗的网格，增加精密感 */
  background-image:
    linear-gradient(rgba(0, 191, 255, 0.1) 1px, transparent 1px),
    linear-gradient(90deg, rgba(0, 191, 255, 0.1) 1px, transparent 1px);
  background-size: 35px 35px;
  background-position: -1px -1px;
  color: var(--cyber-text);
  font-family: 'Helvetica Neue', 'Arial', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif;
  box-sizing: border-box;
  animation: fadeInBg 1s ease-in;
}
@keyframes fadeInBg {
  from { opacity: 0; }
  to { opacity: 1; }
}

.content-box {
  background: rgba(4, 23, 54, 0.8); /* 半透明深蓝背景 */
  backdrop-filter: blur(10px);
  padding: 40px 50px;
  border-radius: 8px;
  border: 1px solid var(--cyber-border);
  box-shadow: 0 0 25px rgba(0, 191, 255, 0.2), inset 0 0 15px rgba(4, 23, 54, 0.5);
  text-align: center;
  max-width: 1000px;
  width: 100%;
}

.entry-header, .credits-section, .entry-footer {
  margin-bottom: 50px;
}

.main-logo {
  max-height: 80px;
  margin-bottom: 25px;
  filter: drop-shadow(0 0 10px var(--cyber-primary));
}

h1.main-title {
  font-size: 2.5rem;
  font-weight: bold;
  margin-bottom: 20px;
  color: #fff;
  text-shadow: 0 0 5px #fff, 0 0 10px var(--cyber-primary), 0 0 15px var(--cyber-primary);
}

.developer-info {
  background: transparent;
  border: 1px dashed var(--cyber-border);
  padding: 15px 20px;
  margin-top: 30px;
  line-height: 1.7;
  font-size: 1rem;
  color: var(--cyber-text-dim);
}
.gamer-ids .divider { color: var(--cyber-primary); }
.email-link { color: var(--cyber-secondary); text-decoration: none; font-weight: bold; }
.email-link:hover { text-shadow: var(--cyber-glow); }

/* --- 鸣谢人员列表样式 --- */
.credits-section h2 {
  font-size: 1.8rem;
  color: var(--cyber-secondary);
  text-shadow: 0 0 5px var(--cyber-secondary);
  margin-bottom: 40px;
  position: relative;
}
.credits-section h2::after {
  content: '';
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  bottom: -15px;
  width: 60px;
  height: 3px;
  background: var(--cyber-primary);
  box-shadow: var(--cyber-glow);
  border-radius: 2px;
}

.credits-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 25px;
}

.credit-card {
  background: rgba(10, 35, 77, 0.7) !important;
  border: 1px solid var(--cyber-border) !important;
  transition: all 0.3s ease;
}
.credit-card:hover {
  transform: translateY(-5px) scale(1.02);
  box-shadow: 0 0 20px var(--cyber-primary);
  border-color: var(--cyber-primary);
}

.credit-avatar {
  width: 60px;
  height: 60px;
  margin-right: 15px;
  border-radius: 50%;
  object-fit: cover;
  border: 2px solid var(--cyber-border);
  transition: all 0.3s ease;
}
.credit-card:hover .credit-avatar {
  border-color: var(--cyber-primary);
  box-shadow: 0 0 10px var(--cyber-primary);
}

.credit-info h3 { color: var(--cyber-text); }
.credit-info p { color: var(--cyber-text-dim); }

.visit-button {
  width: 100%;
  background-color: transparent !important;
  color: var(--cyber-secondary) !important;
  border-color: var(--cyber-secondary) !important;
}
.credit-card:hover .visit-button {
  background-color: var(--cyber-primary) !important;
  color: var(--cyber-bg) !important;
  border-color: var(--cyber-primary) !important;
  box-shadow: 0 0 10px var(--cyber-primary);
}

/* --- 底部和弹窗样式 --- */
.entry-footer { margin-top: 20px; margin-bottom: 0; }
.enter-button {
  background-color: var(--cyber-primary) !important;
  border-color: var(--cyber-primary) !important;
  color: var(--cyber-bg) !important;
  font-weight: bold;
  box-shadow: var(--cyber-glow);
}
.enter-button:hover {
  filter: brightness(1.2);
  box-shadow: 0 0 25px var(--cyber-primary);
}

.sponsor-dialog.impact-dialog .el-dialog { background: transparent; box-shadow: none; }
.sponsor-dialog.impact-dialog .el-dialog__header { display: none; }
.sponsor-dialog.impact-dialog .el-dialog__body { padding: 0; line-height: 0; }
.sponsor-popup-content { position: relative; }
.sponsor-popup-image {
  width: 100%;
  height: auto;
  display: block;
  border-radius: 8px;
  box-shadow: 0 0 15px var(--cyber-primary);
}
.close-on-image {
  position: absolute !important;
  top: 15px;
  right: 15px;
  background-color: rgba(0, 0, 0, 0.5) !important;
  border: 1px solid var(--cyber-primary) !important;
  color: white !important;
  font-size: 20px;
}
</style>