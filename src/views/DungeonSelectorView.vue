<template>
  <div class="page-container">
    <el-card>
      <template #header><h1>大秘境装备选择器</h1></template>

      <el-tabs v-model="activeTab">

        <el-tab-pane label="多目标规划" name="multiTarget">
          <div class="target-input-area">
            <div v-for="(target, index) in multiTargets" :key="index" class="target-row">
              <el-checkbox v-model="target.enabled" :label="`目标 ${index + 1}`" :disabled="index === 0" size="large" border />
              <el-select v-model="target.slot" placeholder="选择部位" :disabled="!target.enabled" style="width: 150px;" clearable>
                <el-option v-for="slot in DUNGEON_DATA.selectable_slots" :key="slot" :label="slot" :value="slot" />
              </el-select>
              <el-select v-model="target.attr1" placeholder="属性1" :disabled="!target.enabled" style="width: 120px;" clearable>
                <el-option v-for="attr in availableAttrs(target, 1)" :key="attr" :label="attr" :value="attr" />
              </el-select>
              <el-select v-model="target.attr2" placeholder="属性2" :disabled="!target.enabled" style="width: 120px;" clearable>
                <el-option v-for="attr in availableAttrs(target, 2)" :key="attr" :label="attr" :value="attr" />
              </el-select>
            </div>
          </div>
          <el-button type="primary" size="large" @click="onMultiTargetCalculate" :loading="isLoading" style="margin-top: 20px;">
            开始计算方案
          </el-button>
        </el-tab-pane>

        <el-tab-pane label="按分类查找" name="categorySearch">
          <div class="target-input-area">
            <div class="target-row">
              <el-radio-group v-model="categorySearch.category">
                <el-radio-button v-for="(slots, cat) in DUNGEON_DATA.slot_categories" :key="cat" :label="cat" />
              </el-radio-group>
            </div>
            <div class="target-row">
              <el-select v-model="categorySearch.attr1" placeholder="期望属性1" style="width: 150px;" clearable>
                <el-option v-for="attr in availableCategoryAttrs(1)" :key="attr" :label="attr" :value="attr" />
              </el-select>
              <el-select v-model="categorySearch.attr2" placeholder="期望属性2" style="width: 150px;" clearable>
                <el-option v-for="attr in availableCategoryAttrs(2)" :key="attr" :label="attr" :value="attr" />
              </el-select>
            </div>
          </div>
          <el-button type="primary" size="large" @click="onCategorySearchCalculate" :loading="isLoading" style="margin-top: 20px;">
            一键查找最优方案
          </el-button>
        </el-tab-pane>

      </el-tabs>

      <el-divider />

      <div class="result-area">
        <h3>计算结果 <span class="tip" v-if="activeTab === 'multiTarget'">(点击条目后可查看详情)</span></h3>
        <el-table :data="results" stripe @row-click="onRowClick" style="cursor: pointer;" empty-text="请先输入目标并开始计算">
          <el-table-column v-if="activeTab === 'categorySearch'" prop="slot" label="目标部位" width="120" />
          <el-table-column prop="rank" label="排名" width="80" align="center" />
          <el-table-column prop="probability" label="期望概率" width="180" align="center" />
          <el-table-column prop="method" label="钥匙类型" />
          <el-table-column prop="dungeon" label="推荐副本" />
          <el-table-column prop="key" label="使用钥匙" />
        </el-table>
      </div>
    </el-card>

    <el-dialog v-model="detailsVisible" title="方案掉落详情" width="600px">
      <div v-if="selectedDetails">
        <el-descriptions title="✅ 固定奖励" :column="1" border>
          <el-descriptions-item v-for="item in selectedDetails.guaranteed" :key="item">{{ item }}</el-descriptions-item>
        </el-descriptions>
        <el-descriptions title="❓ 可能获得的奖励" :column="1" border style="margin-top: 20px;">
          <el-descriptions-item v-for="item in selectedDetails.probabilistic" :key="item">{{ item }}</el-descriptions-item>
        </el-descriptions>
        <el-descriptions title="⚔️ 此方案下所有可能的装备掉落" :column="1" border style="margin-top: 20px;">
          <el-descriptions-item>
            <div v-if="selectedDetails.special_weapons.length > 0">
              <strong>--- 特殊武器掉落 ---</strong>
              <p v-for="item in selectedDetails.special_weapons" :key="item">{{ item }}</p>
            </div>
            <div v-if="selectedDetails.byproducts.length > 0" style="margin-top: 10px;">
              <strong>--- 其他所有可能装备 ---</strong>
              <p v-for="item in selectedDetails.byproducts" :key="item">{{ item }}</p>
            </div>
          </el-descriptions-item>
        </el-descriptions>
      </div>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue';
import { DUNGEON_DATA } from '@/data/constants.js';
import { calculateBestDungeonOption, getDungeonDetailedLoot, calculateBestOptionForCategory } from '@/utils/dungeonOptimizer.js';
import { ElMessage } from 'element-plus';

const activeTab = ref('multiTarget');
const isLoading = ref(false);
const results = ref([]);
const detailsVisible = ref(false);
const selectedDetails = ref(null);

const multiTargets = reactive(
  Array.from({ length: 3 }, (_, i) => ({
    enabled: i === 0,
    slot: null,
    attr1: null,
    attr2: null,
  }))
);

const availableAttrs = (target, attrNum) => {
  const otherAttr = attrNum === 1 ? target.attr2 : target.attr1;
  return DUNGEON_DATA.attributes.all.filter(attr => attr !== otherAttr);
};

async function onMultiTargetCalculate() {
  const activeTargets = multiTargets
    .filter(t => t.enabled)
    .map(t => ({ slot: t.slot, attrs: [t.attr1, t.attr2] }));

  if (activeTargets.length === 0) { ElMessage.error("请至少启用并填写一个目标！"); return; }
  for (const t of activeTargets) { if (!t.slot || !t.attrs[0] || !t.attrs[1]) { ElMessage.error("已启用的目标栏必须填写完整！"); return; } }
  if (new Set(activeTargets.map(t => t.slot)).size !== activeTargets.length) { ElMessage.error("不能选择多个相同的目标部位！"); return; }

  isLoading.value = true;
  results.value = [];
  const rawResults = await calculateBestDungeonOption(activeTargets);
  results.value = rawResults.map(res => ({...res, originalData: res }));
  if (results.value.length === 0) { ElMessage.info("未找到任何可以同时掉落所有指定装备的方案。"); }
  isLoading.value = false;
};

const categorySearch = reactive({
  category: '防具',
  attr1: null,
  attr2: null,
});

const availableCategoryAttrs = (attrNum) => {
  const otherAttr = attrNum === 1 ? categorySearch.attr2 : categorySearch.attr1;
  return DUNGEON_DATA.attributes.all.filter(attr => attr !== otherAttr);
};

async function onCategorySearchCalculate() {
  const { category, attr1, attr2 } = categorySearch;
  if (!category || !attr1 || !attr2) { ElMessage.error("请选择装备分类和两个期望属性！"); return; }

  isLoading.value = true;
  results.value = [];
  results.value = await calculateBestOptionForCategory(category, [attr1, attr2]);
  isLoading.value = false;
};

async function onRowClick(row) {
  if (activeTab.value !== 'multiTarget' || !row.originalData) return;

  selectedDetails.value = await getDungeonDetailedLoot(row.originalData);
  detailsVisible.value = true;
};
</script>

<style scoped>
.page-container { padding: 20px; }
.target-input-area { display: flex; flex-direction: column; gap: 15px; margin-bottom: 20px; }
.target-row { display: flex; align-items: center; gap: 10px; }
.tip { font-size: 12px; color: #909399; font-weight: normal; }
p { margin: 5px 0; }
</style>