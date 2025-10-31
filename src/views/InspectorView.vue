<template>
  <div class="inspector-view">
    <el-card shadow="never" class="inspector-card">
      <template #header>
        <div class="card-header">
          <span>方案查看与微调</span>
        </div>
      </template>

      <div class="import-section">
        <el-input v-model="shareCodeInput" placeholder="在此粘贴分享码..." clearable class="import-input">
          <template #append>
            <el-button @click="handleImport" :icon="Download">导入方案</el-button>
          </template>
        </el-input>
      </div>

      <div v-if="importedSetup" class="display-section">
        <el-table :data="tableData" stripe border height="50%">
          <el-table-column prop="slotName" label="部位" width="120" />
          <el-table-column prop="description" label="配置详情" />
          <el-table-column label="操作" width="120" align="center">
            <template #default="scope">
              <el-button size="small" type="primary" @click="goToTweak(scope.row.slotId)">前往微调</el-button>
            </template>
          </el-table-column>
        </el-table>

        <div class="chart-container">
          <h4>属性构成分析</h4>
          <AttributeChart v-if="attributeDistribution.length > 0" :chart-data="attributeDistribution" />
          <p v-else style="text-align: center; color: #909399;">方案中暂无有效属性数据</p>
        </div>
      </div>

      <el-empty v-else description="请先导入一个方案进行查看" />

    </el-card>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useRouter } from 'vue-router';
import { useCharacterStore } from '@/stores/character.js';
import lz from 'lz-string';
import { SLOTS, ATTRIBUTES, MIXIN_DATA, LEGACY_DATA, EQUIPMENT_TEMPLATES, SPECIAL_ITEMS } from '@/data/constants.js';
import { ElMessage } from 'element-plus';
import { Download } from '@element-plus/icons-vue';
import AttributeChart from '@/components/common/AttributeChart.vue';
import { calculateTotalStatsForSetup } from '@/utils/calculation.js';

const router = useRouter();
const characterStore = useCharacterStore();
const shareCodeInput = ref('');
const importedSetup = ref(null);

const tableData = computed(() => {
  if (!importedSetup.value) return [];
  const data = [];
  for (const slotId in importedSetup.value) {
    const config = importedSetup.value[slotId];
    if (config) {
      data.push({
        slotId: slotId,
        slotName: SLOTS[slotId]?.name,
        description: generateDescription(config),
      });
    }
  }
  return data;
});

const attributeDistribution = computed(() => {
  if (!importedSetup.value) return [];

  const totalPoints = calculateTotalStatsForSetup(importedSetup.value, null, null);

  return Object.entries(totalPoints)
    .filter(([, value]) => value > 0)
    .map(([name, value]) => ({ name, value }));
});

function generateDescription(config) { if (!config || !config.slotId) return '未装备'; const type = SLOTS[config.slotId].type; let desc = []; switch (type) { case 'equipment': if (config.isSpecial) { desc.push(`[${SPECIAL_ITEMS.golden_weapon_9.name}] ${config.selectedAttrs.join(' / ')}`); } else { desc.push(EQUIPMENT_TEMPLATES[config.templateId.replace('TPL_', '').toLowerCase()]?.name); desc.push(`${config.quality}品`); desc.push(`+${config.refinementLevel}炼器`); desc.push(config.selectedAttrs.join(' / ')); } break; case 'star_soul': case 'main_star_soul': desc.push(`${config.quality || ''}品`); desc.push(config.selectedAttrs.join(' / ')); break; case 'mixin': const mixinTypeKey = Object.keys(MIXIN_DATA).find(key => MIXIN_DATA[key].id === config.type || key === config.type); const mixinType = MIXIN_DATA[mixinTypeKey]; if(mixinType) {desc.push(mixinType.name); if (config.type === 'treasure') desc.push(`(等级 ${config.level})`); desc.push(config.selectedAttrs.join(' / '));} break; default: desc.push('详细配置见微调页面'); } return desc.filter(Boolean).join(' | '); }

function handleImport() {
  const code = shareCodeInput.value.trim();
  if (!code) { ElMessage.warning('请输入分享码！'); return; }
  try {
    const decompressed = lz.decompressFromEncodedURIComponent(code);
    const parsedData = JSON.parse(decompressed);
    if (parsedData && typeof parsedData === 'object') {
      importedSetup.value = parsedData;
      characterStore.setOriginalSetup(parsedData);
      ElMessage.success('方案导入成功！');
    }
  } catch (error) { ElMessage.error('解析分享码失败，数据可能已损坏。'); }
}

function goToTweak(slotId) {
  if (!importedSetup.value) return;
  characterStore.loadWholeSetup(importedSetup.value);
  router.push({ path: '/app/builder', query: { tweakSlot: slotId } });
}
</script>

<style scoped>
.inspector-view, .inspector-card { height: 100%; }
:deep(.el-card__body) { height: calc(100% - 60px); display: flex; flex-direction: column; }
.card-header { font-size: 18px; font-weight: bold; }
.import-section { margin-bottom: 20px; }
.display-section { flex-grow: 1; min-height: 0; display: flex; flex-direction: column; }
.import-input :deep(.el-input-group__append) {
  background-color: #409EFF;
  color: white;
}
.import-input :deep(.el-input-group__append .el-button:hover) {
  background-color: #79bbff;
}
.chart-container {
  flex-grow: 1;
  padding-top: 20px;
  min-height: 0;
}
.chart-container h4 {
  margin: 0 0 10px 0;
  text-align: center;
}
</style>