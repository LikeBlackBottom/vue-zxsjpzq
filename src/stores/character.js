import { defineStore } from 'pinia';
import { ref, computed, reactive } from 'vue';
import { SLOTS, ATTRIBUTES, ARTIFACT_DATA, LEGACY_DATA } from '@/data/constants.js';
import { calculateStatsForConfig, calculateTotalStatsForSetup } from '@/utils/calculation.js';

export const useCharacterStore = defineStore('character', () => {
  const equippedItems = reactive({});
  for (const slotId in SLOTS) { equippedItems[slotId] = null; }
  const currentlyConfiguringItem = ref(null);
  const activeElixir = ref(null);
  const activeFood = ref(null);
  const originalSetup = ref(null);

  const configuringItemStats = computed(() => calculateStatsForConfig(currentlyConfiguringItem.value));

  const totalStats = computed(() => calculateTotalStatsForSetup(equippedItems, activeElixir.value, activeFood.value));

  const statsDifference = computed(() => {
    if (!originalSetup.value) return null;
    const originalTotal = calculateTotalStatsForSetup(originalSetup.value, activeElixir.value, activeFood.value);
    const currentTotal = totalStats.value;
    const diff = {};
    ATTRIBUTES.forEach(attr => { diff[attr] = (currentTotal[attr] || 0) - (originalTotal[attr] || 0); });
    return diff;
  });

  const finalPercentages = computed(() => {
    const rates = ARTIFACT_DATA.conversionRates;
    const finalNumericPercentages = {};
    ATTRIBUTES.forEach(attr => { finalNumericPercentages[attr] = totalStats.value[attr] / (rates[attr] || 1); });
    const bookConfig = equippedItems.book;
    if (bookConfig && bookConfig.books) {
      bookConfig.books.forEach(book => {
        if (book.attr && book.value > 0) {
          finalNumericPercentages[book.attr] += book.value;
        }
      });
    }
    const effectConfig = equippedItems.effect;
    if (effectConfig && effectConfig.effects) {
      effectConfig.effects.forEach(effect => {
        if (effect.attr === '命中率减少' && effect.value !== 0) {
          finalNumericPercentages['命中'] -= effect.value;
        }
      });
    }
    const formattedPercentages = {};
    for(const attr in finalNumericPercentages) {
      if (rates[attr]) { formattedPercentages[`${attr}率`] = `${finalNumericPercentages[attr].toFixed(2)}%`; }
    }
    return formattedPercentages;
  });

  function startConfiguring(slotId) {
    const existingItem = equippedItems[slotId];
    if (existingItem) { currentlyConfiguringItem.value = JSON.parse(JSON.stringify(existingItem)); return; }
    const slotType = SLOTS[slotId].type;
    let newConfig = { slotId: slotId, adjustments: {}, };
    ATTRIBUTES.forEach(attr => { newConfig.adjustments[attr] = 0; });
    let typeSpecificConfig = {};
    switch (slotType) {
      case 'equipment': typeSpecificConfig = { templateId: 'TPL_STANDARD', quality: 355, refinementLevel: 0, selectedAttrs: [ATTRIBUTES[0], ATTRIBUTES[1]], isSpecial: false, specialId: null, }; break;
      case 'star_soul': typeSpecificConfig = { quality: 375, selectedAttrs: [ATTRIBUTES[0], ATTRIBUTES[1]], }; break;
      case 'mixin': typeSpecificConfig = { type: 'normal', level: 1, selectedAttrs: [ATTRIBUTES[0], ATTRIBUTES[1]], }; break;
      case 'artifact': typeSpecificConfig = { type: ATTRIBUTES[0], basePercentage: 1, refinementLevel: 0, }; break;
      case 'effect': typeSpecificConfig = { effects: Array.from({ length: LEGACY_DATA.effects.maxCount }, () => ({ attr: null, value: LEGACY_DATA.effects.minValue })) }; break;
      case 'infusion': typeSpecificConfig = { infusions: Array.from({ length: LEGACY_DATA.infusions.maxCount }, () => ({ attr: null, type: null })) }; break;
      case 'book': typeSpecificConfig = { books: Array.from({ length: LEGACY_DATA.books.maxCount }, () => ({ attr: null, value: LEGACY_DATA.books.minPercentage })) }; break;
      case 'main_star_soul': typeSpecificConfig = { selectedAttrs: [ATTRIBUTES[0]], }; break;
    }
    currentlyConfiguringItem.value = { ...newConfig, ...typeSpecificConfig };
  }

  function equipCurrentItem() { if (currentlyConfiguringItem.value) { const slotId = currentlyConfiguringItem.value.slotId; equippedItems[slotId] = JSON.parse(JSON.stringify(currentlyConfiguringItem.value)); } }
  function unequipItem(slotId) { equippedItems[slotId] = null; if (currentlyConfiguringItem.value && currentlyConfiguringItem.value.slotId === slotId) { startConfiguring(slotId); } }
  function adjustConfiguringItemStat(attr, amount) { const item = currentlyConfiguringItem.value; if (item && item.adjustments && item.adjustments.hasOwnProperty(attr)) { item.adjustments[attr] += amount; } }
  function updateActiveElixir(config) { activeElixir.value = config; }
  function updateActiveFood(config) { activeFood.value = config; }

  function unequipAll() {
    for (const slotId in equippedItems) {
      equippedItems[slotId] = null;
    }
    if (currentlyConfiguringItem.value) {
      startConfiguring(currentlyConfiguringItem.value.slotId);
    }
  }

  function loadWholeSetup(setup) {
    unequipAll();
    for (const slotId in setup) {
      if (SLOTS[slotId]) {
        equippedItems[slotId] = setup[slotId];
      }
    }
  }

  function setOriginalSetup(setup) {
    originalSetup.value = setup;
  }

  function clearOriginalSetup() {
    originalSetup.value = null;
  }

  return {
    equippedItems,
    currentlyConfiguringItem,
    configuringItemStats,
    activeElixir,
    activeFood,
    totalStats,
    finalPercentages,
    startConfiguring,
    equipCurrentItem,
    unequipItem,
    adjustConfiguringItemStat,
    updateActiveElixir,
    updateActiveFood,
    unequipAll,
    originalSetup,
    statsDifference,
    loadWholeSetup,
    setOriginalSetup,
    clearOriginalSetup,
  };
});