<!-- src/components/CharacterStats.vue (最终版) -->
<template>
  <div class="stats-container">
    <el-card shadow="never">
      <!-- 【新增】全局增益配置区 -->
      <div class="global-buffs">
        <el-form label-position="top">
          <el-form-item label="丹药">
            <div class="supply-row">
              <el-select v-model="elixirSelection.id" placeholder="选择丹药" clearable @change="onElixirChange">
                <el-option v-for="elixir in SUPPLY_DATA.elixirs" :key="elixir.id" :label="elixir.name" :value="elixir.id" />
              </el-select>
              <el-select v-if="isDoubleElixir" v-model="elixirSelection.attrs[0]" placeholder="属性1" @change="onElixirChange"><el-option v-for="attr in ATTRIBUTES" :key="attr" :label="attr" :value="attr"/></el-select>
              <el-select v-model="elixirSelection.attrs[isDoubleElixir ? 1 : 0]" placeholder="属性" @change="onElixirChange"><el-option v-for="attr in ATTRIBUTES" :key="attr" :label="attr" :value="attr"/></el-select>
            </div>
          </el-form-item>
          <el-form-item label="食物">
            <div class="supply-row">
              <el-select v-model="foodSelection.id" placeholder="选择食物" clearable @change="onFoodChange">
                <el-option v-for="food in SUPPLY_DATA.foods" :key="food.id" :label="food.name" :value="food.id"/>
              </el-select>
              <el-select v-model="foodSelection.attr" placeholder="选择属性" @change="onFoodChange"><el-option v-for="attr in ATTRIBUTES" :key="attr" :label="attr" :value="attr"/></el-select>
            </div>
          </el-form-item>
        </el-form>
      </div>

      <el-divider />

      <template #header><div class="card-header"><span>角色最终属性</span></div></template>
      <el-descriptions :column="1" border size="small">
        <el-descriptions-item v-for="(value, attr) in totalStats" :key="attr" :label="attr">
          <template #label><span class="label-cell">{{ attr }}</span></template>
          <span class="value-cell">{{ value }}</span>
        </el-descriptions-item>
      </el-descriptions>

      <!-- 【修改】显示真实的百分比 -->
      <el-divider>最终百分比</el-divider>
      <div class="percentage-stats">
        <p v-for="(value, key) in finalPercentages" :key="key">
          {{ key }}: <span class="percentage-value">{{ value }}</span>
        </p>
      </div>
    </el-card>
  </div>
</template>

<script setup>
import { ref, reactive, computed, watch } from 'vue';
import { storeToRefs } from 'pinia';
import { useCharacterStore } from '@/stores/character.js';
import { SUPPLY_DATA, ATTRIBUTES } from '@/data/constants.js';

const characterStore = useCharacterStore();
const { updateActiveElixir, updateActiveFood } = characterStore;
const { totalStats, finalPercentages } = storeToRefs(characterStore);

// 本地状态，用于驱动UI选择
const elixirSelection = reactive({ id: null, attrs: [null, null] });
const foodSelection = reactive({ id: null, attr: null });

// 判断当前选择的丹药是否是双属性
const isDoubleElixir = computed(() => {
  if (!elixirSelection.id) return false;
  return SUPPLY_DATA.elixirs[elixirSelection.id]?.type === 'double';
});

// 监听本地选择变化，并更新到Pinia Store
function onElixirChange() {
  if (!elixirSelection.id) {
    updateActiveElixir(null);
    return;
  }
  const elixir = { id: elixirSelection.id, attrs: [] };
  if (isDoubleElixir.value) {
    elixir.attrs = [elixirSelection.attrs[0], elixirSelection.attrs[1]];
  } else {
    elixir.attrs = [elixirSelection.attrs[0]];
  }
  updateActiveElixir(elixir);
}
function onFoodChange() {
  if (!foodSelection.id || !foodSelection.attr) {
    updateActiveFood(null);
    return;
  }
  updateActiveFood({ ...foodSelection });
}
</script>

<style scoped>
.stats-container { text-align: left; }
.global-buffs { padding: 0 10px 10px 10px; }
.supply-row { display: flex; gap: 10px; width: 100%; }
.card-header { font-weight: bold; }
.label-cell { font-weight: 500; }
.value-cell { font-weight: bold; color: #409EFF; }
.percentage-stats p { font-size: 14px; color: #606266; margin: 8px 0; }
.percentage-value { font-weight: bold; }
:deep(.el-form-item__label) { padding-bottom: 0; }
</style>