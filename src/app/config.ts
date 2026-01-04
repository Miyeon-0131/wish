/**
 * WishRelay 应用配置文件
 * 
 * 在这里可以快速配置 DeepSeek API
 */

// ================================
// DeepSeek API 配置
// ================================

/**
 * 是否启用 DeepSeek API
 * - true: 使用真实的 DeepSeek AI 进行分析
 * - false: 使用模拟数据（关键词匹配）
 */
export const USE_DEEPSEEK = true;

/**
 * DeepSeek API Key
 * 
 * 获取方式：
 * 1. 访问 https://platform.deepseek.com/
 * 2. 注册并登录
 * 3. 进入 API 管理页面
 * 4. 创建 API Key 并复制到这里
 * 
 * ⚠️ 安全提示：不要将 API Key 提交到公开仓库
 */
export const DEEPSEEK_API_KEY = 'sk-12cb4f5889d64523aab485c41c36ed22';

/**
 * DeepSeek API 端点
 * 通常不需要修改
 */
export const DEEPSEEK_API_URL = 'https://api.deepseek.com/v1/chat/completions';

/**
 * DeepSeek 模型名称
 * 默认：deepseek-chat
 */
export const DEEPSEEK_MODEL = 'deepseek-chat';

// ================================
// AI 参数配置
// ================================

/**
 * Temperature (创造性)
 * 范围：0-1
 * - 0: 更确定性，更一致
 * - 1: 更有创造性，更多样化
 */
export const AI_TEMPERATURE = 0.7;

/**
 * 最大 Token 数
 * 控制 AI 回复的长度
 */
export const AI_MAX_TOKENS = 500;

/**
 * 心愿接力生成的最大 Token 数
 */
export const RELAY_MAX_TOKENS = 800;