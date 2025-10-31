import { DUNGEON_DATA } from '@/data/constants.js';

function getSingleItemProbability(target, dungeonName, keyName, keyType) {
  const allAttrs = DUNGEON_DATA.attributes.all;
  const numTotalAttrs = allAttrs.length;
  const dungeonData = DUNGEON_DATA.dungeons[dungeonName];
  const { slot: targetSlot, attrs: targetAttributes } = target;

  if (keyType === 'attribute') {
    if (!dungeonData.loot_slots.includes(targetSlot)) {
      return 0.0;
    }

    let currentLootPool = [...dungeonData.loot_slots];
    if (dungeonData.special_weapon_drops && dungeonData.special_weapon_drops[keyName]) {
      const specialDrops = dungeonData.special_weapon_drops[keyName];
      currentLootPool.push(...Array(specialDrops.length).fill('武器'));
    }

    const slotCount = currentLootPool.filter(s => s === targetSlot).length;
    const probSlot = slotCount / currentLootPool.length;

    const guaranteedAttr = DUNGEON_DATA.keys.attribute[keyName];

    if (targetAttributes.has(guaranteedAttr)) {
      return probSlot * (1 / (numTotalAttrs - 1));
    } else {
      return 0.0;
    }
  }
  else if (keyType === 'location') {
    const keySlots = DUNGEON_DATA.keys.location[keyName];
    const intersectionSlots = dungeonData.loot_slots.filter(slot => keySlots.includes(slot));

    if (!intersectionSlots.includes(targetSlot)) {
      return 0.0;
    }

    const finalLootPool = [...intersectionSlots, '武器', '武器'];
    const slotCount = finalLootPool.filter(s => s === targetSlot).length;
    const probSlot = slotCount / finalLootPool.length;

    const probAttr = 1 / (numTotalAttrs * (numTotalAttrs - 1) / 2);
    return probSlot * probAttr;
  }
  return 0.0;
}

export function calculateBestDungeonOption(targets) {
  const results = [];
  const dungeons = DUNGEON_DATA.dungeons;
  const keys = DUNGEON_DATA.keys;

  for (const dungeonName in dungeons) {
    for (const keyType in keys) {
      for (const keyName in keys[keyType]) {
        let totalProbSum = 0.0;
        let isPossiblePlan = true;

        for (const target of targets) {
          const targetWithSet = { ...target, attrs: new Set(target.attrs) };
          const prob = getSingleItemProbability(targetWithSet, dungeonName, keyName, keyType);

          if (prob === 0) {
            isPossiblePlan = false;
            break;
          }
          totalProbSum += prob;
        }

        if (isPossiblePlan) {
          results.push({
            type: `dungeon_${keyType}_key`,
            dungeon: dungeonName,
            key: keyName,
            probabilityValue: totalProbSum,
            rank: 0,
            probability: `${(totalProbSum * 100).toFixed(6)}%`,
            method: keyType === 'attribute' ? '属性钥匙' : '部位钥匙'
          });
        }
      }
    }
  }

  results.sort((a, b) => b.probabilityValue - a.probabilityValue);

  results.forEach((res, i) => {
    if (i === 0) res.rank = '🥇';
    else if (i === 1) res.rank = '🥈';
    else if (i === 2) res.rank = '🥉';
    else res.rank = ` ${i + 1} `;
  });

  return results;
}

export function getDungeonDetailedLoot(option) {
  const details = {
    guaranteed: [...DUNGEON_DATA.global_rewards.guaranteed],
    probabilistic: [...DUNGEON_DATA.global_rewards.probabilistic],
    byproducts: new Set(),
    special_weapons: []
  };

  const allAttrs = DUNGEON_DATA.attributes.all;
  const { dungeon: dungeonName, key: keyName } = option;
  const dungeonData = DUNGEON_DATA.dungeons[dungeonName];
  details.guaranteed.push(`星魄礼包 (${dungeonData.star_souls.join(', ')})`);

  const keyType = option.method === '属性钥匙' ? 'attribute' : 'location';

  if (keyType === 'attribute') {
    const lockedAttr = DUNGEON_DATA.keys.attribute[keyName];
    const otherAttrs = allAttrs.filter(attr => attr !== lockedAttr);

    dungeonData.loot_slots.forEach(slot => {
      otherAttrs.forEach(attr => details.byproducts.add(`[${slot}] ${lockedAttr} + ${attr}`));
    });

    if (dungeonData.special_weapon_drops && dungeonData.special_weapon_drops[keyName]) {
      dungeonData.special_weapon_drops[keyName].forEach(weaponAttrs => {
        details.special_weapons.push(`[武器] ${weaponAttrs[0]} + ${weaponAttrs[1]}`);
      });
    }
  }
  else if (keyType === 'location') {
    const keySlots = DUNGEON_DATA.keys.location[keyName];
    const intersectionSlots = dungeonData.loot_slots.filter(slot => keySlots.includes(slot));
    const finalLootPool = [...intersectionSlots, '武器', '武器'];

    finalLootPool.forEach(slot => details.byproducts.add(`[${slot}] (两种属性随机)`));
  }

  details.byproducts = Array.from(details.byproducts).sort();

  return details;
}

export function calculateBestOptionForCategory(categoryName, attrs) {
  const categorySlots = DUNGEON_DATA.slot_categories[categoryName];
  if (!categorySlots) return [];

  const results = [];

  for (const slot of categorySlots) {
    const singleTarget = [{ slot: slot, attrs: attrs }];

    const optionsForSlot = calculateBestDungeonOption(singleTarget);

    if (optionsForSlot.length > 0) {
      const bestOption = optionsForSlot[0];
      results.push({
        slot: slot,
        ...bestOption
      });
    } else {
      results.push({
        slot: slot,
        probability: '无方案',
        dungeon: '-',
        key: '-',
        method: '-'
      });
    }
  }

  return results;
}