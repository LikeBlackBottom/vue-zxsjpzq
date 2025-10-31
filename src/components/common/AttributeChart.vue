<!-- src/components/common/AttributeChart.vue -->
<template>
  <v-chart class="chart" :option="chartOption" autoresize />
</template>

<script setup>
import { use } from 'echarts/core';
import { CanvasRenderer } from 'echarts/renderers';
import { PieChart } from 'echarts/charts';
import {
  TitleComponent,
  TooltipComponent,
  LegendComponent,
} from 'echarts/components';
import VChart, { THEME_KEY } from 'vue-echarts';
import { ref, computed, provide } from 'vue';

// 注册 ECharts 必要的组件
use([
  CanvasRenderer,
  PieChart,
  TitleComponent,
  TooltipComponent,
  LegendComponent,
]);

// 定义组件接收的 props
const props = defineProps({
  chartData: {
    type: Array,
    required: true,
    // e.g., [{ name: '会心', value: 1500 }, { name: '专精', value: 1200 }]
  },
});

// ECharts 的配置项
const chartOption = computed(() => ({
  tooltip: {
    trigger: 'item',
    formatter: '{a} <br/>{b} : {c} ({d}%)',
  },
  legend: {
    orient: 'vertical',
    left: 'left',
    data: props.chartData.map(item => item.name),
  },
  series: [
    {
      name: '属性构成',
      type: 'pie',
      radius: ['50%', '70%'], // 设置为环形图
      avoidLabelOverlap: false,
      label: {
        show: false,
        position: 'center',
      },
      emphasis: {
        label: {
          show: true,
          fontSize: '20',
          fontWeight: 'bold',
        },
      },
      labelLine: {
        show: false,
      },
      data: props.chartData,
    },
  ],
}));
</script>

<style scoped>
.chart {
  height: 100%;
  width: 100%;
}
</style>