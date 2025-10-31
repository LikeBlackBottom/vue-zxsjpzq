import { SLOTS, ATTRIBUTES, SPECIAL_ITEMS, MIXIN_DATA, ARTIFACT_DATA, LEGACY_DATA, SUPPLY_DATA } from '@/data/constants.js';
import { SLOT_MODELS, REINFORCEMENT_RATIOS, sanitizeQuality } from '@/data/models.js';

export function calculateEquipmentStats(config) {
  const slotId = config.slotId; const result = {};
  if (config.isSpecial && config.specialId) { if (config.specialId === SPECIAL_ITEMS.golden_weapon_9.id) { const value = 249; const [attr1, attr2] = config.selectedAttrs; result[attr1] = (result[attr1] || 0) + value; result[attr2] = (result[attr2] || 0) + value; } return result; }
  const model = SLOT_MODELS[slotId]; if (!model) return {};
  const quality = sanitizeQuality(config.quality); const refinementLevel = config.refinementLevel; const baseAttributeValue = model.promotionModel(quality); const reinforcementRatio = REINFORCEMENT_RATIOS[refinementLevel] || 0; const reinforcementBonus = Math.floor(baseAttributeValue * reinforcementRatio); const finalAttributeValuePerTrait = baseAttributeValue + reinforcementBonus; const [attr1, attr2] = config.selectedAttrs;
  if (config.templateId === 'TPL_STANDARD') { result[attr1] = (result[attr1] || 0) + finalAttributeValuePerTrait; result[attr2] = (result[attr2] || 0) + finalAttributeValuePerTrait; } else if (config.templateId === 'TPL_RAID') { const attributePool = finalAttributeValuePerTrait * 2; const majorValue = Math.round(attributePool * 0.7); const minorValue = attributePool - majorValue; if (attr1 === attr2) { result[attr1] = (result[attr1] || 0) + attributePool; } else { result[attr1] = (result[attr1] || 0) + majorValue; result[attr2] = (result[attr2] || 0) + minorValue; } }
  if (config.adjustments) { for (const attr in config.adjustments) { result[attr] = (result[attr] || 0) + config.adjustments[attr]; } }
  return result;
}

export function calculateStarSoulStats(config) {
  const result = {};
  const value = 88;
  const [attr1, attr2] = config.selectedAttrs;
  if (attr1 && attr1 !== '命中') {
    result[attr1] = (result[attr1] || 0) + value;
  }
  if (config.quality >= 385 && attr2 && attr2 !== '命中') {
    result[attr2] = (result[attr2] || 0) + value;
  }
  if (config.adjustments) {
    for (const attr in config.adjustments) {
      result[attr] = (result[attr] || 0) + config.adjustments[attr];
    }
  }
  return result;
}

export function calculateMixinStats(config) {
  const result = {};
  if (config.type === 'normal') {
    const value = MIXIN_DATA.normal.value;
    const [attr1, attr2] = config.selectedAttrs;
    if (attr1) result[attr1] = (result[attr1] || 0) + value;
    if (attr2) result[attr2] = (result[attr2] || 0) + value;
  }
  else if (config.type === 'normal_375') {
    const majorValue = MIXIN_DATA.normal_375.majorValue;
    const minorValue = MIXIN_DATA.normal_375.minorValue;
    const [attr1, attr2] = config.selectedAttrs;
    if (attr1) result[attr1] = (result[attr1] || 0) + majorValue;
    if (attr2) result[attr2] = (result[attr2] || 0) + minorValue;
  }
  else if (config.type === 'treasure') {
    const levelData = MIXIN_DATA.treasure.levels[config.level];
    if (levelData) {
      const value = levelData.value;
      const attr = config.selectedAttrs[0];
      if (attr) result[attr] = (result[attr] || 0) + value;
    }
  }
  if (config.adjustments) {
    for (const attr in config.adjustments) {
      result[attr] = (result[attr] || 0) + config.adjustments[attr];
    }
  }
  return result;
}

export function calculateArtifactStats(config) {
  const result = {};
  const selectedType = config.type;
  const basePercentage = config.basePercentage;
  const refinementLevel = config.refinementLevel;
  if (!selectedType || !ARTIFACT_DATA.conversionRates[selectedType]) { return {}; }
  const conversionRate = ARTIFACT_DATA.conversionRates[selectedType];
  const baseValue = basePercentage * conversionRate;
  const refinementBonus = refinementLevel * ARTIFACT_DATA.refinementBonusPerLevel;
  const finalValue = baseValue + refinementBonus;
  result[selectedType] = finalValue;
  if (config.adjustments) { for (const attr in config.adjustments) { result[attr] = (result[attr] || 0) + config.adjustments[attr]; } }
  return result;
}

export function calculateMainStarSoulStats(config) {
  const result = {};
  const value = 176;
  const attr = config.selectedAttrs[0];
  if (attr && attr !== '命中') {
    result[attr] = value;
  }
  if (config.adjustments) {
    for (const attr in config.adjustments) {
      result[attr] = (result[attr] || 0) + config.adjustments[attr];
    }
  }
  return result;
}

export function calculateEffectStats(config) {
  const result = {};
  config.effects.forEach(effect => {
    if (effect.attr && effect.value !== 0) {
      if (effect.attr !== '命中率减少') {
        result[effect.attr] = (result[effect.attr] || 0) + effect.value;
      }
    }
  });
  if (config.adjustments) { for (const attr in config.adjustments) { result[attr] = (result[attr] || 0) + config.adjustments[attr]; } }
  return result;
}

export function calculateInfusionStats(config) {
  const result = {};
  config.infusions.forEach(infusion => {
    if (infusion.attr && infusion.type) {
      const infusionData = LEGACY_DATA.infusions.types[infusion.type];
      if (infusionData) {
        result[infusion.attr] = (result[infusion.attr] || 0) + infusionData.value;
      }
    }
  });
  if (config.adjustments) { for (const attr in config.adjustments) { result[attr] = (result[attr] || 0) + config.adjustments[attr]; } }
  return result;
}

export function calculateStatsForConfig(config) {
  if (!config || !config.slotId) return null;
  const slotType = SLOTS[config.slotId].type;
  switch (slotType) {
    case 'equipment': return calculateEquipmentStats(config);
    case 'star_soul': return calculateStarSoulStats(config);
    case 'mixin': return calculateMixinStats(config);
    case 'artifact': return calculateArtifactStats(config);
    case 'effect': return calculateEffectStats(config);
    case 'infusion': return calculateInfusionStats(config);
    case 'main_star_soul': return calculateMainStarSoulStats(config);
    default: return null;
  }
}

export function calculateTotalStatsForSetup(setup, activeElixir, activeFood) {
  const finalTotal = { '调息': 0, '专精': 0, '命中': 0, '破甲': 0, '会心': 252 };
  for (const slotId in setup) {
    const itemConfig = setup[slotId];
    if (itemConfig) {
      const itemStats = calculateStatsForConfig(itemConfig);
      if (itemStats) {
        for (const attr in itemStats) {
          if (finalTotal.hasOwnProperty(attr)) {
            finalTotal[attr] += itemStats[attr];
          }
        }
      }
    }
  }
  if (activeElixir && activeElixir.id) {
    const elixirData = Object.values(SUPPLY_DATA.elixirs).find(e => e.id === activeElixir.id);
    if (elixirData) {
      activeElixir.attrs.forEach(attr => {
        if (attr && finalTotal.hasOwnProperty(attr)) {
          finalTotal[attr] += elixirData.value;
        }
      });
    }
  }
  if (activeFood && activeFood.id) {
    const foodData = Object.values(SUPPLY_DATA.foods).find(f => f.id === activeFood.id);
    if (foodData && activeFood.attr) {
      finalTotal[activeFood.attr] += foodData.value;
    }
  }
  return finalTotal;
}