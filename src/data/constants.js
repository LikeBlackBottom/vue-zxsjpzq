export const ATTRIBUTES = ['调息', '专精', '命中', '破甲', '会心'];

export const SLOTS = {
  helmet: { key: 'helmet', name: '头盔', type: 'equipment' },
  chest: { key: 'chest', name: '上衣', type: 'equipment' },
  wrist: { key: 'wrist', name: '手腕', type: 'equipment' },
  weapon: { key: 'weapon', name: '武器', type: 'equipment' },
  belt: { key: 'belt', name: '腰带', type: 'equipment' },
  pants: { key: 'pants', name: '裤子', type: 'equipment' },
  shoes: { key: 'shoes', name: '鞋子', type: 'equipment' },
  talisman: { key: 'talisman', name: '护符', type: 'equipment' },
  jade: { key: 'jade', name: '玉佩', type: 'equipment' },
  seal: { key: 'seal', name: '法印', type: 'equipment' },
  token: { key: 'token', name: '令牌', type: 'equipment' },
  necklace: { key: 'necklace', name: '项链', type: 'equipment' },
  bracelet: { key: 'bracelet', name: '手链', type: 'equipment' },
  star_soul_1: { key: 'star_soul_1', name: '星魄·一', type: 'star_soul' },
  star_soul_2: { key: 'star_soul_2', name: '星魄·二', type: 'star_soul' },
  star_soul_3: { key: 'star_soul_3', name: '星魄·三', type: 'star_soul' },
  star_soul_4: { key: 'star_soul_4', name: '星魄·四', type: 'star_soul' },
  main_star_soul: { key: 'main_star_soul', name: '主星魄', type: 'main_star_soul' },
  mixin_1: { key: 'mixin_1', name: '魂源·一', type: 'mixin' },
  mixin_2: { key: 'mixin_2', name: '魂源·二', type: 'mixin' },
  mixin_3: { key: 'mixin_3', name: '魂源·三', type: 'mixin' },
  mixin_4: { key: 'mixin_4', name: '魂源·四', type: 'mixin' },
  mixin_5: { key: 'mixin_5', name: '魂源·五', type: 'mixin' },
  mixin_6: { key: 'mixin_6', name: '魂源·六', type: 'mixin' },
  mixin_7: { key: 'mixin_7', name: '魂源·七', type: 'mixin' },
  mixin_8: { key: 'mixin_8', name: '魂源·八', type: 'mixin' },
  artifact: { key: 'artifact', name: '法宝', type: 'artifact' },
  effect:   { key: 'effect',   name: '铭锋效果', type: 'effect' },
  infusion: { key: 'infusion', name: '灌注',     type: 'infusion' },
  book:     { key: 'book',     name: '天书',     type: 'book' },
};

export const EQUIPMENT_TEMPLATES = {
  standard: { id: 'TPL_STANDARD', name: '标准装备' },
  raid: { id: 'TPL_RAID', name: '团本装备' },
};

export const SPECIAL_ITEMS = {
  golden_weapon_9: {
    id: 'SP_GOLDEN_WEAPON_9',
    name: '+9 金色武器',
    slot: 'weapon',
  },
};

export const MIXIN_DATA = {
  normal: {
    id: 'MIXIN_NORMAL',
    name: '普通混元 (+49)',
    value: 49,
  },
  normal_375: {
    id: 'MIXIN_NORMAL_375',
    name: '375品混元 (+84/+36)',
    majorValue: 84,
    minorValue: 36,
  },
  treasure: {
    id: 'MIXIN_TREASURE',
    name: '挖宝混元',
    levels: { 1: { name: 'I级', value: 115 }, 2: { name: 'II级', value: 130 }, 3: { name: 'III级', value: 170 }, }
  }
};

export const ARTIFACT_DATA = {
  conversionRates: {
    '调息': 99, '专精': 99, '命中': 80, '破甲': 99, '会心': 99,
  },
  refinementBonusPerLevel: 40,
};

export const LEGACY_DATA = {
  effects: {
    maxCount: 4,
    minValue: 70,
    maxValue: 300,
  },
  infusions: {
    maxCount: 6,
    types: {
      zhisheng: { name: '至圣', value: 34 },
      wuji: { name: '无极', value: 52 },
    }
  },
  books: {
    maxCount: 5,
    minPercentage: 1,
    maxPercentage: 10,
  }
};

export const SUPPLY_DATA = {
  elixirs: {
    single_200: { id: 'single_200', name: '灵丹 (+200)', type: 'single', value: 200 },
    single_250: { id: 'single_250', name: '灵丹 (+250)', type: 'single', value: 250 },
    single_300: { id: 'single_300', name: '灵丹 (+300)', type: 'single', value: 300 },
    double_165: { id: 'double_165', name: '双属性灵丹 (+165)', type: 'double', value: 165 },
  },
  foods: {
    food_67: { id: 'food_67', name: '食物 (+67)', value: 67 },
    food_86: { id: 'food_86', name: '食物 (+86)', value: 86 },
    food_100: { id: 'food_100', name: '食物 (+100)', value: 100 },
  }
};

export const DUNGEON_DATA = {
  dungeons: {
    "侠影渡黄泉": { loot_slots: ["上衣", "头", "腰带", "护符", "令牌", "法印"], star_souls: ["紫垣", "荧惑", "紫微"], special_weapon_drops: { "超心": [["会心", "调息"]], "凝神": [["会心", "调息"], ["调息", "命中"]], "专注": [["调息", "命中"]] } },
    "护塔破冥幻": { loot_slots: ["上衣", "手腕", "鞋子", "护符", "手链", "项链"], star_souls: ["紫垣", "荧惑", "紫微"], special_weapon_drops: { "超心": [["会心", "专精"]], "致知": [["会心", "专精"], ["专精", "命中"]], "专注": [["专精", "命中"]] } },
    "邪宗天罚": { loot_slots: ["头", "裤子", "腰带", "护符", "手链", "项链"], star_souls: ["太渊", "玄戈", "云螭"], special_weapon_drops: { "超心": [["会心", "命中"]], "凝神": [["调息", "破甲"]], "破军": [["调息", "破甲"]], "专注": [["会心", "命中"]] } },
    "飞舟越沧海": { loot_slots: ["裤子", "手腕", "鞋子", "护符", "令牌", "法印"], star_souls: ["紫垣", "荧惑", "紫微"], special_weapon_drops: { "超心": [["会心", "破甲"]], "凝神": [["调息", "专精"]], "致知": [["调息", "专精"]], "破军": [["会心", "破甲"]] } },
    "撼山证道": { loot_slots: ["头", "手腕", "护符", "护符", "手链", "项链"], star_souls: ["太渊", "玄戈", "云螭"], special_weapon_drops: { "致知": [["专精", "破甲"]], "破军": [["专精", "破甲"], ["破甲", "命中"]], "专注": [["破甲", "命中"]] } },
  },
  attributes: { all: ["会心", "专精", "破甲", "命中", "调息"] },
  keys: {
    attribute: { "超心": "会心", "凝神": "调息", "致知": "专精", "破军": "破甲", "专注": "命中" },
    location: { "斩龙": ["武器", "上衣", "头", "裤子", "手腕"], "固守": ["武器", "腰带", "鞋子", "护符"], "秘宝": ["武器", "令牌", "法印", "手腕", "项链"] }
  },
  selectable_slots: ["上衣", "头", "裤子", "腰带", "手腕", "鞋子", "护符", "令牌", "法印", "手链", "项链"],
  global_rewards: { guaranteed: ["355魂源礼包"], probabilistic: ["仙辉灵珠袋"] },
  slot_categories: {
    '防具': ["上衣", "头", "裤子", "腰带", "手腕", "鞋子"],
    '武器': ["武器"],
    '首饰': ["护符", "令牌", "法印", "手链", "项链", "玉佩"]
  }
};