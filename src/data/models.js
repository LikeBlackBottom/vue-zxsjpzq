// src/data/models.js (修正后)

/**
 * @file 包含所有核心计算模型和规则
 * - 基于355品为起点的升品成长模型
 * - 精确的炼器系数表
 * - 槽位与模型的绑定
 */

// 最终版炼器系数表
export const REINFORCEMENT_RATIOS = {
  0: 0, 1: 0.05, 2: 0.10, 3: 0.15, 4: 0.20, 5: 0.24, // +1到+5为推断值
  6: 0.29, 7: 0.34, 8: 0.39, 9: 0.45, 10: 0.52, 11: 0.60, 12: 0.69,
  13: 0.79, 14: 0.90, 15: 1.02,
};

// 【核心修正】升品成长模型 (Promotion Models)
// 所有函数接收品级P(Quality)作为参数, 返回该品级下标准装备【单个词条】的【基础属性值 A(P)】
// 这个值【不包含】炼器加成。
const PROMOTION_MODELS = {
  /**
   * 模型一: 手腕、腰带
   * A(P) = 86 + n' * 2
   */
  MODEL_1: (P) => {
    const n_prime = (P - 355) / 5;
    return 86 + n_prime * 2;
  },
  /**
   * 模型二: 头、鞋子
   * A(P) = 109 + (ceil(n'/2)*2) + (floor(n'/2)*3)
   */
  MODEL_2: (P) => {
    const n_prime = (P - 355) / 5;
    return 109 + (Math.ceil(n_prime / 2) * 2) + (Math.floor(n_prime / 2) * 3);
  },
  /**
   * 模型三: 上衣、裤子
   * A(P) = 158 + (ceil(n'/2)*4) + (floor(n'/2)*3)
   */
  MODEL_3: (P) => {
    const n_prime = (P - 355) / 5;
    return 158 + (Math.ceil(n_prime / 2) * 4) + (Math.floor(n_prime / 2) * 3);
  },
  /**
   * 模型四: 武器
   * A(P) = 183 + n' * 4
   */
  MODEL_4: (P) => {
    const n_prime = (P - 355) / 5;
    return 183 + n_prime * 4;
  },
  /**
   * 模型五: 所有饰品
   * A(P) = 124 + n' * 2
   */
  MODEL_5: (P) => {
    const n_prime = (P - 355) / 5;
    return 124 + n_prime * 2;
  },
};

// 槽位与计算模型的绑定 (保持不变)
export const SLOT_MODELS = {
  helmet:   { promotionModel: PROMOTION_MODELS.MODEL_2 },
  chest:    { promotionModel: PROMOTION_MODELS.MODEL_3 },
  wrist:    { promotionModel: PROMOTION_MODELS.MODEL_1 },
  weapon:   { promotionModel: PROMOTION_MODELS.MODEL_4 },
  belt:     { promotionModel: PROMOTION_MODELS.MODEL_1 },
  pants:    { promotionModel: PROMOTION_MODELS.MODEL_3 },
  shoes:    { promotionModel: PROMOTION_MODELS.MODEL_2 },
  talisman: { promotionModel: PROMOTION_MODELS.MODEL_5 },
  jade:     { promotionModel: PROMOTION_MODELS.MODEL_5 },
  seal:     { promotionModel: PROMOTION_MODELS.MODEL_5 },
  token:    { promotionModel: PROMOTION_MODELS.MODEL_5 },
  necklace: { promotionModel: PROMOTION_MODELS.MODEL_5 },
  bracelet: { promotionModel: PROMOTION_MODELS.MODEL_5 },
};

// 增加一个品级合法性检查的辅助函数
export function sanitizeQuality(p) {
  if (p < 355) return 355;
  if (p > 395) return 395;
  // 确保品级是5的倍数，如果不是，则向下取到最近的5的倍数
  const remainder = (p - 355) % 5;
  return p - remainder;
}