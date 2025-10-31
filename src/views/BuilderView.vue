<template>
  <el-container class="builder-view-container">
    <el-header class="builder-header">
      <h1>游戏配装器</h1>
      <div class="header-buttons">
        <el-button type="primary" plain @click="showImportDialog">
          <el-icon><Download /></el-icon>
          导入方案
        </el-button>
        <el-button type="success" plain @click="showShareDialog">
          <el-icon><Share /></el-icon>
          分享方案
        </el-button>
        <el-button type="danger" plain @click="handleUnequipAll">一键卸下</el-button>
      </div>
    </el-header>
    <el-container class="builder-main-area">

      <el-aside width="220px" class="builder-sidebar">
        <AppBuilderSidebar @slot-selected="handleSlotChange" />
      </el-aside>

      <el-main class="builder-content-panel">
        <el-empty v-if="!configItem" description="请从左侧选择一个槽位进行配置" />
        <el-card v-else shadow="never" class="config-card">
          <template #header><div class="card-header"><span>正在配置: {{ SLOTS[configItem.slotId].name }}</span></div></template>

          <div v-if="SLOTS[configItem.slotId].type === 'equipment'"><el-form label-width="100px" label-position="left"><el-form-item v-if="configItem.slotId === 'weapon'" :label="SPECIAL_ITEMS.golden_weapon_9.name"><el-switch v-model="configItem.isSpecial" @change="toggleSpecial('golden_weapon_9')" /></el-form-item></el-form><el-divider v-if="configItem.slotId === 'weapon'" /><el-form :disabled="configItem.isSpecial" label-width="100px" label-position="left"><el-form-item label="品级"><el-input-number v-model="configItem.quality" :min="355" :max="395" :step="5" /></el-form-item><el-form-item label="炼器等级"><el-input-number v-model="configItem.refinementLevel" :min="0" :max="15" /></el-form-item><el-form-item label="装备类型"><el-radio-group v-model="configItem.templateId"><el-radio-button label="TPL_STANDARD">标准装备</el-radio-button><el-radio-button label="TPL_RAID">团本装备</el-radio-button></el-radio-group></el-form-item><el-form-item label="属性词条 1"><el-select v-model="configItem.selectedAttrs[0]" placeholder="请选择"><el-option v-for="attr in ATTRIBUTES" :key="attr" :label="attr" :value="attr" /></el-select></el-form-item><el-form-item label="属性词条 2"><el-select v-model="configItem.selectedAttrs[1]" placeholder="请选择"><el-option v-for="attr in ATTRIBUTES" :key="attr" :label="attr" :value="attr" /></el-select></el-form-item></el-form></div>

          <div v-else-if="SLOTS[configItem.slotId].type === 'star_soul'"><el-form label-width="100px" label-position="left"><el-form-item label="品级"><el-input-number v-model="configItem.quality" :min="300" :max="385" step-strictly /><div class="el-form-item__description">385品及以上为双属性</div></el-form-item><el-form-item label="属性词条 1"><el-select v-model="configItem.selectedAttrs[0]" placeholder="请选择"><el-option v-for="attr in ATTRIBUTES" :key="attr" :label="attr" :value="attr" /></el-select></el-form-item><el-form-item v-if="configItem.quality >= 385" label="属性词条 2"><el-select v-model="configItem.selectedAttrs[1]" placeholder="请选择"><el-option v-for="attr in ATTRIBUTES" :key="attr" :label="attr" :value="attr" /></el-select></el-form-item></el-form></div>

          <div v-else-if="SLOTS[configItem.slotId].type === 'mixin'"><el-form label-width="100px" label-position="left"><el-form-item label="魂源类型"><el-radio-group v-model="configItem.type"><el-radio-button label="normal">{{ MIXIN_DATA.normal.name }}</el-radio-button><el-radio-button label="normal_375">{{ MIXIN_DATA.normal_375.name }}</el-radio-button><el-radio-button label="treasure">{{ MIXIN_DATA.treasure.name }}</el-radio-button></el-radio-group></el-form-item><template v-if="configItem.type === 'normal' || configItem.type === 'normal_375'"><el-form-item label="属性词条 1"><el-select v-model="configItem.selectedAttrs[0]" placeholder="请选择"><el-option v-for="attr in ATTRIBUTES" :key="attr" :label="attr" :value="attr" /></el-select></el-form-item><el-form-item label="属性词条 2"><el-select v-model="configItem.selectedAttrs[1]" placeholder="请选择"><el-option v-for="attr in ATTRIBUTES" :key="attr" :label="attr" :value="attr" /></el-select></el-form-item></template><template v-if="configItem.type === 'treasure'"><el-form-item label="属性词条"><el-select v-model="configItem.selectedAttrs[0]" placeholder="请选择属性"><el-option v-for="attr in ATTRIBUTES" :key="attr" :label="attr" :value="attr" /></el-select></el-form-item><el-form-item label="等级"><el-select v-model="configItem.level" placeholder="请选择等级"><el-option v-for="(levelData, level) in MIXIN_DATA.treasure.levels" :key="level" :label="levelData.name" :value="Number(level)" /></el-select></el-form-item></template></el-form></div>

          <div v-else-if="SLOTS[configItem.slotId].type === 'artifact'"><el-form label-width="100px" label-position="left"><el-form-item label="法宝类型"><el-select v-model="configItem.type" placeholder="请选择类型"><el-option v-for="attr in ATTRIBUTES" :key="attr" :label="attr" :value="attr" /></el-select></el-form-item><el-form-item label="基础加成"><el-slider v-model="configItem.basePercentage" :min="0" :max="5" show-input :format-tooltip="val => `+${val}%`" /></el-form-item><el-form-item label="精炼等级"><el-input-number v-model="configItem.refinementLevel" :min="0" :max="10" /></el-form-item></el-form></div>

          <div v-else-if="SLOTS[configItem.slotId].type === 'main_star_soul'"><el-form label-width="100px" label-position="left"><el-form-item label="属性词条"><el-select v-model="configItem.selectedAttrs[0]" placeholder="请选择属性"><el-option v-for="attr in ATTRIBUTES" :key="attr" :label="attr" :value="attr"/></el-select></el-form-item></el-form></div>

          <div v-else-if="SLOTS[configItem.slotId].type === 'effect'"><div class="legacy-grid"><div v-for="(effect, index) in configItem.effects" :key="index" class="legacy-item"><el-select v-model="effect.attr" placeholder="选择属性" clearable><el-option v-for="attr in [...ATTRIBUTES, '命中率减少']" :key="attr" :label="attr" :value="attr"/></el-select><el-input-number v-if="effect.attr !== '命中率减少'" v-model="effect.value" :min="0" :max="300" :disabled="!effect.attr" /><el-slider v-else v-model="effect.value" :min="1" :max="3" show-input :format-tooltip="val => `-${val}%`" :disabled="!effect.attr" /></div></div></div>

          <div v-else-if="SLOTS[configItem.slotId].type === 'infusion'"><div class="legacy-grid"><div v-for="(infusion, index) in configItem.infusions" :key="index" class="legacy-item"><el-select v-model="infusion.attr" placeholder="选择属性" clearable><el-option v-for="attr in ATTRIBUTES" :key="attr" :label="attr" :value="attr"/></el-select><el-select v-model="infusion.type" placeholder="选择品级" clearable :disabled="!infusion.attr"><el-option v-for="(typeData, typeKey) in LEGACY_DATA.infusions.types" :key="typeKey" :label="typeData.name" :value="typeKey"/></el-select></div></div></div>

          <div v-else-if="SLOTS[configItem.slotId].type === 'book'"><div class="legacy-grid"><div v-for="(book, index) in configItem.books" :key="index" class="legacy-item"><el-select v-model="book.attr" placeholder="选择属性" clearable><el-option v-for="attr in ATTRIBUTES" :key="attr" :label="attr" :value="attr"/></el-select><el-slider v-model="book.value" :min="LEGACY_DATA.books.minPercentage" :max="LEGACY_DATA.books.maxPercentage" show-input :format-tooltip="val => `+${val}%`" :disabled="!book.attr" /></div></div></div>

          <el-divider>当前配置预览</el-divider>
          <div class="preview-stats"><div v-for="(value, attr) in configuringItemStats" :key="attr" class="preview-row"><span>{{ attr }}: <span class="preview-value">+{{ value }}</span></span><el-button-group class="tweak-buttons"><el-button :icon="Remove" size="small" @click="handleAdjust(attr, -1)" /><el-button :icon="Plus" size="small" @click="handleAdjust(attr, 1)" /></el-button-group></div><p v-if="!configuringItemStats || Object.keys(configuringItemStats).length === 0">无属性</p></div>

          <el-divider />
          <div class="action-buttons"><el-button type="primary" @click="handleEquip">装备</el-button><el-button type="danger" plain @click="handleUnequip">卸下</el-button></div>
        </el-card>
      </el-main>

      <el-aside width="320px" class="builder-stats-panel">
        <CharacterStats />
        <div v-if="statsDifference" class="diff-panel">
          <el-divider>与原始方案差异</el-divider>
          <el-descriptions :column="1" border size="small">
            <el-descriptions-item v-for="(value, attr) in statsDifference" :key="attr" :label="attr">
              <span :class="{'positive': value > 0, 'negative': value < 0}">
                {{ value > 0 ? '+' : '' }}{{ value }}
              </span>
            </el-descriptions-item>
          </el-descriptions>
        </div>
      </el-aside>
    </el-container>
  </el-container>

  <el-dialog v-model="isImportDialogVisible" title="导入方案" width="500px">
    <el-alert
      title="请在此处粘贴分享链接或分享码"
      type="info"
      :closable="false"
      show-icon
      style="margin-bottom: 20px;"
    />
    <el-input
      v-model="shareCodeInput"
      type="textarea"
      :rows="5"
      placeholder="粘贴完整的分享URL或 ?share= 后面的分享码..."
    />
    <template #footer>
      <span class="dialog-footer">
        <el-button @click="isImportDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleImport">
          确认导入
        </el-button>
      </span>
    </template>
  </el-dialog>

  <el-dialog v-model="isShareDialogVisible" title="分享方案" width="500px">
    <el-alert
      title="分享码已生成，请手动复制"
      type="success"
      :closable="false"
      show-icon
      style="margin-bottom: 20px;"
    />
    <el-input
      v-model="shareCodeOutput"
      type="textarea"
      :rows="5"
      readonly
      placeholder="生成的分享码将显示在这里..."
    />
    <template #footer>
      <span class="dialog-footer">
        <el-button type="primary" @click="isShareDialogVisible = false">
          完成
        </el-button>
      </span>
    </template>
  </el-dialog>

</template>

<script setup>
import { computed, onMounted, ref, watch } from 'vue';
import { storeToRefs } from 'pinia';
import { useCharacterStore } from '@/stores/character.js';
import { SLOTS, ATTRIBUTES, SPECIAL_ITEMS, MIXIN_DATA, ARTIFACT_DATA, LEGACY_DATA } from '@/data/constants.js';
import CharacterStats from '@/components/CharacterStats.vue';
import AppBuilderSidebar from '@/components/layout/AppBuilderSidebar.vue';
import { Plus, Remove, Share, Download } from '@element-plus/icons-vue';
import { ElMessageBox, ElMessage } from 'element-plus';
import lz from 'lz-string';
import { useRoute, useRouter } from 'vue-router';

const characterStore = useCharacterStore();
const { currentlyConfiguringItem: configItem, configuringItemStats, statsDifference } = storeToRefs(characterStore);
const { adjustConfiguringItemStat, unequipAll } = characterStore;
const route = useRoute();
const router = useRouter();

const isImportDialogVisible = ref(false);
const shareCodeInput = ref('');
const isShareDialogVisible = ref(false);
const shareCodeOutput = ref('');

function handleSlotChange(selectedSlotId) { characterStore.startConfiguring(selectedSlotId); }
function toggleSpecial(type) { if (!configItem.value) return; if (configItem.value.isSpecial) { configItem.value.specialId = SPECIAL_ITEMS.golden_weapon_9.id; } else { configItem.value.specialId = null; } }
function handleEquip() { characterStore.equipCurrentItem(); }
function handleUnequip() { if (configItem.value) { characterStore.unequipItem(configItem.value.slotId); } }
function handleAdjust(attr, amount) { adjustConfiguringItemStat(attr, amount); }
function formatPercentage(value) { return `+${value}%`; }
function handleUnequipAll() { ElMessageBox.confirm('确定要卸下所有已装备的物品吗?', '警告', { confirmButtonText: '确定', cancelButtonText: '取消', type: 'warning', }).then(() => { unequipAll(); }).catch(() => {}); }

function generateShareCode() {
  const dataToShare = characterStore.equippedItems;
  const compactedData = {};
  for (const key in dataToShare) {
    if (dataToShare[key] !== null) {
      compactedData[key] = dataToShare[key];
    }
  }
  if (Object.keys(compactedData).length === 0) {
    ElMessage.warning('当前没有任何已装备的物品可以分享！');
    return null;
  }
  const jsonString = JSON.stringify(compactedData);
  return lz.compressToEncodedURIComponent(jsonString);
}

function showShareDialog() {
  const code = generateShareCode();
  if (!code) return;
  shareCodeOutput.value = code;
  isShareDialogVisible.value = true;
}

function showImportDialog() {
  shareCodeInput.value = '';
  isImportDialogVisible.value = true;
}

function handleImport() {
  const code = shareCodeInput.value.trim();
  if (!code) {
    ElMessage.warning('请输入分享码！');
    return;
  }

  let shareData = code;
  if (code.includes('?share=')) {
    try {
      shareData = new URL(code).searchParams.get('share');
    } catch(e) {
      ElMessage.error('输入的链接格式不正确！');
      return;
    }
  }

  if (!shareData) {
    ElMessage.error('未在输入内容中找到有效的分享码！');
    return;
  }

  try {
    const decompressed = lz.decompressFromEncodedURIComponent(shareData);
    const parsedData = JSON.parse(decompressed);
    if (parsedData && typeof parsedData === 'object') {
      characterStore.unequipAll();
      for (const slotId in parsedData) {
        if (SLOTS[slotId]) {
          characterStore.equippedItems[slotId] = parsedData[slotId];
        }
      }
      ElMessage.success('已成功导入配装方案！');
      isImportDialogVisible.value = false;
    }
  } catch (error) {
    console.error("解析分享码失败:", error);
    ElMessage.error('解析分享码失败，数据可能已损坏。');
  }
}

onMounted(() => {
  const shareData = route.query.share;
  if (shareData && typeof shareData === 'string') {
    try {
      const decompressed = lz.decompressFromEncodedURIComponent(shareData);
      const parsedData = JSON.parse(decompressed);

      if (parsedData && typeof parsedData === 'object') {
        characterStore.unequipAll();

        for (const slotId in parsedData) {
          if (SLOTS[slotId]) {
            characterStore.equippedItems[slotId] = parsedData[slotId];
          }
        }

        ElMessage.success('已成功加载分享的配装方案！');

        const url = new URL(window.location);
        url.searchParams.delete('share');
        window.history.replaceState({}, document.title, url);
      }
    } catch (error) {
      console.error("解析分享链接失败:", error);
      ElMessage.error('解析分享链接失败，数据可能已损坏。');
    }
  }

  const tweakSlotId = route.query.tweakSlot;
  if (tweakSlotId) {
    handleSlotChange(tweakSlotId);
    router.replace({ query: { ...route.query, tweakSlot: undefined } });
  }
});

watch(() => route.path, (newPath) => {
  if (newPath !== '/app/builder') {
    characterStore.clearOriginalSetup();
  }
});
</script>

<style scoped>
.builder-view-container, .builder-main-area {
  height: calc(100vh - 60px);
}
.builder-header {
  background-color: #fff;
  border-bottom: 1px solid #dcdfe6;
  display: flex;
  align-items: center;
  height: 60px;
}
.builder-header h1 {
  margin: 0;
  font-size: 20px;
}
.builder-sidebar {
  background-color: #fff;
  border-right: 1px solid #eee;
  padding: 0;
}
.builder-content-panel {
  background-color: #f9fafc;
  padding: 20px;
}
.builder-stats-panel {
  background-color: #fff;
  border-left: 1px solid #eee;
  padding: 0;
}
.config-card {
  border: none;
  height: 100%;
}
.card-header { font-weight: bold; }
.header-buttons {
  margin-left: auto;
  display: flex;
  gap: 10px;
}
.preview-stats { font-size: 14px; color: #606266; }
.preview-row { display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px; }
.preview-value { font-weight: bold; color: #67c23a; }
.action-buttons { text-align: right; }
.el-form-item__description { font-size: 12px; color: #909399; line-height: 1.5; }
.legacy-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 15px; }
.legacy-item { display: flex; flex-direction: column; gap: 10px; }
.diff-panel { padding: 0 20px 20px 20px; }
.positive { color: #67c23a; }
.negative { color: #f56c6c; }
</style>