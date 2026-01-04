# DeepSeek API 接入指南

## 当前状态

目前应用使用 **模拟数据**（关键词匹配）来演示功能。如果需要接入真实的 DeepSeek AI，请按照以下步骤操作。

## 快速开始（推荐方式）

### 步骤 1: 获取 DeepSeek API Key

1. 访问 [DeepSeek 官网](https://platform.deepseek.com/)
2. 注册账号并登录
3. 进入 API 管理页面
4. 创建新的 API Key 并复制

### 步骤 2: 配置 API（在 config.ts 文件中）

打开文件 `/src/app/config.ts`，进行以下修改：

**1. 启用 DeepSeek API：**
```typescript
export const USE_DEEPSEEK = true; // 改为 true
```

**2. 填入你的 API Key：**
```typescript
export const DEEPSEEK_API_KEY = 'sk-xxxxxxxxxxxxxxxxxxxxxxxx'; // 替换为你的真实 API Key
```

**3. （可选）调整 AI 参数：**
```typescript
export const AI_TEMPERATURE = 0.7;  // 创造性 (0-1)
export const AI_MAX_TOKENS = 500;   // 最大输出长度
```

就这么简单！保存文件后刷新浏览器即可。

---

## 详细配置说明

### 方式一：使用 config.ts（推荐）

这是最简单的方式，所有配置都在一个文件中：

```typescript
// /src/app/config.ts

export const USE_DEEPSEEK = true;                          // 启用真实 API
export const DEEPSEEK_API_KEY = 'sk-your-api-key-here';   // 你的 API Key
export const DEEPSEEK_API_URL = 'https://api.deepseek.com/v1/chat/completions';
export const DEEPSEEK_MODEL = 'deepseek-chat';

export const AI_TEMPERATURE = 0.7;     // 创造性程度
export const AI_MAX_TOKENS = 500;      // 心愿分析最大长度
export const RELAY_MAX_TOKENS = 800;   // 心愿接力最大长度
```

### 方式二：直接修改 deepseekAPI.ts（高级）

如果你需要更细致的控制，可以直接编辑 `/src/app/utils/deepseekAPI.ts`

```typescript
// DeepSeek API 配置
const DEEPSEEK_API_KEY = 'YOUR_DEEPSEEK_API_KEY_HERE'; // 请替换为你的 DeepSeek API Key
const DEEPSEEK_API_URL = 'https://api.deepseek.com/v1/chat/completions';
const DEEPSEEK_MODEL = 'deepseek-chat';

const AI_TEMPERATURE = 0.7;  // 创造性 (0-1)
const AI_MAX_TOKENS = 500;   // 最大输出长度
const RELAY_MAX_TOKENS = 800; // 心愿接力最大长度

// 是否启用真实API（设置为true时使用DeepSeek，false时使用模拟数据）
export const USE_REAL_API = true;
```

### 步骤 3: 保存并测试

1. 保存文件
2. 刷新浏览器
3. 输入心愿进行测试

## API 功能说明

启用 DeepSeek API 后，以下功能将使用真实的 AI 分析：

### 1. 心愿解析 (`analyzeWishWithDeepSeek`)

**功能：** 分析用户输入的心愿，提取结构化信息

**输入：** 用户的心愿文本（如 "我已经考上理想大学了，但现在有点迷茫"）

**输出：**
- `type`: 心愿类型（学习发展 / 心理状态 / 生活方向）
- `status`: 目标状态（已完成 / 进行中 / 计划中 / 转换期）
- `achievement`: 隐性成就推断（可选）
- `confidence`: 置信度（high / medium / low）
- `emotion`: 情感基调

**示例：**
```json
{
  "type": "学习发展",
  "status": "已完成",
  "achievement": "成功考入目标大学（推断完成高中学习目标）",
  "confidence": "high",
  "emotion": "成就感中带有迷茫"
}
```

### 2. 心愿接力生成 (`generateRelayUsersWithDeepSeek`)

**功能：** 根据用户心愿生成 3 个相似轨迹的用户案例

**输入：**
- 用户的心愿文本
- 心愿分析结果

**输出：** 3 个心愿接力案例，每个包含：
- `previousWish`: 曾经的心愿（与用户相似）
- `currentWish`: 现在的心愿（展示下一阶段）
- `timeGap`: 时间间隔
- `similarity`: 相似度分数

## 模型配置

DeepSeek API 使用以下参数：

```typescript
{
  model: 'deepseek-chat',        // DeepSeek 对话模型
  temperature: 0.7,              // 创造性程度（0-1）
  max_tokens: 500,               // 最大输出长度
  response_format: {             // 返回格式
    type: 'json_object'          // 要求返回 JSON
  }
}
```

## 错误处理

如果 API 调用失败，系统会自动回退到模拟数据，确保用户体验不受影响。

错误会在控制台输出，便于调试：

```javascript
console.error('DeepSeek API 调用失败:', error);
```

## 费用说明

DeepSeek API 按使用量计费。建议：

1. 在测试阶段先使用模拟数据
2. 确认功能正常后再启用真实 API
3. 关注 API 使用量，避免超出预算

## 安全提示

⚠️ **重要：不要将 API Key 提交到 Git 仓库！**

建议的做法：
1. 使用环境变量存储 API Key
2. 将包含 API Key 的文件添加到 `.gitignore`
3. 在生产环境使用服务端代理调用 API

## 技术支持

如有问题，请查看：
- [DeepSeek API 文档](https://platform.deepseek.com/docs)
- [DeepSeek 社区论坛](https://github.com/deepseek-ai)

## 切换回模拟数据

如果想回到模拟数据模式，只需将 `USE_REAL_API` 改回 `false` 即可：

```typescript
export const USE_REAL_API = false;
```