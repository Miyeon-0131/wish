import type { AnalysisResult } from '../components/WishAnalysis';
import {
  USE_DEEPSEEK,
  DEEPSEEK_API_KEY,
  DEEPSEEK_API_URL,
  DEEPSEEK_MODEL,
  AI_TEMPERATURE,
  AI_MAX_TOKENS,
  RELAY_MAX_TOKENS
} from '../config';

// 导出配置供其他模块使用
export const USE_REAL_API = USE_DEEPSEEK;

interface DeepSeekMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

interface DeepSeekResponse {
  choices: Array<{
    message: {
      content: string;
    };
  }>;
}

/**
 * 调用 DeepSeek API 分析用户心愿
 */
export async function analyzeWishWithDeepSeek(wish: string): Promise<AnalysisResult> {
  const systemPrompt = `你是 WishRelay（心愿接力）的AI分析助手，专注于青少年和学生的目标管理与心理健康。

你的任务是分析用户输入的心愿，提取以下信息并以JSON格式返回：

1. type（心愿类型）: "学习发展" | "心理状态" | "生活方向"
   - 学习发展：包括升学、申请、考试、转专业等学业相关
   - 心理状态：包括迷茫、焦虑、压力、情绪等心理相关
   - 生活方向：包括人生选择、职业规划、兴趣探索等方向相关

2. status（目标状态）: "已完成" | "进行中" | "计划中" | "转换期"
   - 已完成：明确表达已达成某个目标
   - 进行中：正在进行某个行动
   - 计划中：表达想要做某事但还未开始
   - 转换期：表达要改变、转向、调整等

3. achievement（隐性成就推断，可选）: string | undefined
   - 即使用户没有明确说明成就，也要根据语义推断其已完成的隐性成就
   - 例如："考上大学"可推断完成"高中学习目标"
   - 例如："想转专业"可推断"已进入大学并适应基础学习"
   - 如果无法推断出成就，请直接省略此字段，不要设置为null或undefined

4. confidence（置信度）: "high" | "medium" | "low"
   - high: 用户明确表达，信息充分
   - medium: 可以合理推断，但有一定不确定性
   - low: 信息较少，推断较多

5. emotion（情感基调）: string
   - 描述用户当前的主要情绪状态，例如：
   - "期待与不确定并存"
   - "成就感中带有迷茫"
   - "焦虑与希望交织"
   - "勇气与不安并存"

返回格式（纯JSON，不要其他内容）:
{
  "type": "学习发展",
  "status": "已完成",
  "achievement": "成功考入目标大学（推断完成高中学习目标）",
  "confidence": "high",
  "emotion": "成就感中带有迷茫"
}`;

  const messages: DeepSeekMessage[] = [
    {
      role: 'system',
      content: systemPrompt
    },
    {
      role: 'user',
      content: `请分析这个心愿：${wish}`
    }
  ];

  try {
    const response = await fetch(DEEPSEEK_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${DEEPSEEK_API_KEY}`
      },
      body: JSON.stringify({
        model: DEEPSEEK_MODEL, // 使用 DeepSeek 的对话模型
        messages: messages,
        temperature: AI_TEMPERATURE,
        max_tokens: AI_MAX_TOKENS,
        response_format: { type: 'json_object' } // 要求返回JSON格式
      })
    });

    if (!response.ok) {
      throw new Error(`DeepSeek API 错误: ${response.status} ${response.statusText}`);
    }

    const data: DeepSeekResponse = await response.json();
    const content = data.choices[0]?.message?.content;

    if (!content) {
      throw new Error('DeepSeek API 返回内容为空');
    }

    // 清理可能的格式问题
    let cleanedContent = content.trim();
    if (cleanedContent.startsWith('```json')) {
      cleanedContent = cleanedContent.replace(/^```json\s*/, '').replace(/\s*```$/, '');
    } else if (cleanedContent.startsWith('```')) {
      cleanedContent = cleanedContent.replace(/^```\s*/, '').replace(/\s*```$/, '');
    }
    
    // 替换 JavaScript 的 undefined 为 null
    cleanedContent = cleanedContent.replace(/:\s*undefined\s*([,}\]])/g, ': null$1');

    const result = JSON.parse(cleanedContent);
    
    // 清理和验证数据
    const cleanedResult: AnalysisResult = {
      type: result.type || '生活方向',
      status: result.status || '探索中',
      confidence: result.confidence || 'medium',
      emotion: result.emotion || '期待与不确定',
      // 只有在 achievement 存在且不为 null/undefined 时才包含
      ...(result.achievement && result.achievement !== 'undefined' && result.achievement !== 'null' 
        ? { achievement: result.achievement } 
        : {}
      )
    };
    
    return cleanedResult;
  } catch (error) {
    console.error('DeepSeek API 调用失败:', error);
    
    // 如果API调用失败，返回默认结果
    return {
      type: '生活方向',
      status: '探索中',
      confidence: 'low',
      emotion: '期待与不确定',
      achievement: undefined
    };
  }
}

/**
 * 使用 DeepSeek API 生成心愿接力用户数据
 */
export async function generateRelayUsersWithDeepSeek(
  userWish: string,
  analysisResult: AnalysisResult
): Promise<any[]> {
  const systemPrompt = `你是 WishRelay 的数据生成助手。根据用户的心愿和分析结果，生成3个真实感强的"心愿接力"案例。

心愿接力的核心逻辑：
- 展示曾经历相似目标阶段的用户
- 展示他们现在的下一阶段目标
- 强调"每个人都会继续迷茫"，不制造榜样压力

返回格式（纯JSON数组）:
[
  {
    "id": "1",
    "previousWish": "曾经的心愿（与用户当前状态相似）",
    "currentWish": "现在的心愿（展示继续成长和新的困惑）",
    "timeGap": "6个月后/1年后/8个月后等",
    "similarity": 0.85
  }
]

要求：
1. previousWish 要与用户当前心愿相似度高
2. currentWish 要展示真实的下一阶段困惑，而非完美结局
3. timeGap 要合理（3个月-2年）
4. similarity 在 0.75-0.95 之间
5. 生成3个不同的案例`;

  const messages: DeepSeekMessage[] = [
    {
      role: 'system',
      content: systemPrompt
    },
    {
      role: 'user',
      content: `用户心愿：${userWish}\n分析结果：类型=${analysisResult.type}, 状态=${analysisResult.status}`
    }
  ];

  try {
    const response = await fetch(DEEPSEEK_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${DEEPSEEK_API_KEY}`
      },
      body: JSON.stringify({
        model: DEEPSEEK_MODEL,
        messages: messages,
        temperature: 0.8,
        max_tokens: RELAY_MAX_TOKENS,
        response_format: { type: 'json_object' }
      })
    });

    if (!response.ok) {
      throw new Error(`DeepSeek API 错误: ${response.status}`);
    }

    const data: DeepSeekResponse = await response.json();
    const content = data.choices[0]?.message?.content;

    if (!content) {
      throw new Error('DeepSeek API 返回内容为空');
    }

    // 清理可能的格式问题
    let cleanedContent = content.trim();
    if (cleanedContent.startsWith('```json')) {
      cleanedContent = cleanedContent.replace(/^```json\s*/, '').replace(/\s*```$/, '');
    } else if (cleanedContent.startsWith('```')) {
      cleanedContent = cleanedContent.replace(/^```\s*/, '').replace(/\s*```$/, '');
    }
    
    // 替换 JavaScript 的 undefined 为 null
    cleanedContent = cleanedContent.replace(/:\s*undefined\s*([,}\]])/g, ': null$1');

    const result = JSON.parse(cleanedContent);
    
    // 如果返回的是对象包含数组，提取数组
    if (Array.isArray(result)) {
      return result;
    } else if (result.relayUsers && Array.isArray(result.relayUsers)) {
      return result.relayUsers;
    } else if (result.data && Array.isArray(result.data)) {
      return result.data;
    }
    
    return [];
  } catch (error) {
    console.error('DeepSeek API 调用失败:', error);
    return [];
  }
}

/**
 * 调用 DeepSeek API 进行聊天对话
 */
export async function callDeepSeekAPI(
  conversationHistory: Array<{ role: string; content: string }>,
  systemPrompt: string
): Promise<string> {
  const messages: DeepSeekMessage[] = [
    {
      role: 'system',
      content: systemPrompt
    },
    ...conversationHistory.map(msg => ({
      role: msg.role as 'user' | 'assistant',
      content: msg.content
    }))
  ];

  try {
    const response = await fetch(DEEPSEEK_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${DEEPSEEK_API_KEY}`
      },
      body: JSON.stringify({
        model: DEEPSEEK_MODEL,
        messages: messages,
        temperature: 0.7,
        max_tokens: 500
      })
    });

    if (!response.ok) {
      throw new Error(`DeepSeek API 错误: ${response.status} ${response.statusText}`);
    }

    const data: DeepSeekResponse = await response.json();
    const content = data.choices[0]?.message?.content;

    if (!content) {
      throw new Error('DeepSeek API 返回内容为空');
    }

    return content.trim();
  } catch (error) {
    console.error('DeepSeek 聊天 API 调用失败:', error);
    throw error;
  }
}

/**
 * 使用 DeepSeek API 生成行动建议
 */
export async function generateActionGuidanceWithDeepSeek(
  userWish: string,
  analysisResult: AnalysisResult
): Promise<any[]> {
  const systemPrompt = `你是 WishRelay 的行动建议助手。基于用户的心愿和分析结果，生成3-5个具体的行动建议。

核心原则：
1. 不涉及评价，只提供可能的方向
2. 基于真实可行性，而非理想化目标
3. 考虑成本和难度的多样性
4. 尊重用户的不确定性，不强迫做决定

返回格式（纯JSON数组）:
[
  {
    "title": "简短的行动标题（6-10字）",
    "description": "具体的行动描述，包括为什么这个方向值得尝试，以及可能的收获（50-80字）",
    "effort": "low" | "medium" | "high"
  }
]

effort 定义：
- low: 低成本，容易开始，1-2周可以尝试
- medium: 中等投入，需要一定时间和精力，1-2个月
- high: 需要较大投入，可能涉及重大决策，3个月以上

要求：
1. 生成3-5个不同方向的建议
2. effort 要有梯度，至少包含 low 和 medium
3. 描述要具体可操作，避免空洞的鼓励
4. 考虑用户当前的心理状态（${analysisResult.emotion}）
5. 针对心愿类型（${analysisResult.type}）和状态（${analysisResult.status}）给出合适建议`;

  const messages: DeepSeekMessage[] = [
    {
      role: 'system',
      content: systemPrompt
    },
    {
      role: 'user',
      content: `用户心愿：${userWish}\n分析结果：类型=${analysisResult.type}, 状态=${analysisResult.status}, 情感=${analysisResult.emotion}`
    }
  ];

  try {
    const response = await fetch(DEEPSEEK_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${DEEPSEEK_API_KEY}`
      },
      body: JSON.stringify({
        model: DEEPSEEK_MODEL,
        messages: messages,
        temperature: 0.7,
        max_tokens: 1000,
        response_format: { type: 'json_object' }
      })
    });

    if (!response.ok) {
      throw new Error(`DeepSeek API 错误: ${response.status}`);
    }

    const data: DeepSeekResponse = await response.json();
    const content = data.choices[0]?.message?.content;

    if (!content) {
      throw new Error('DeepSeek API 返回内容为空');
    }

    // 清理可能的格式问题
    let cleanedContent = content.trim();
    if (cleanedContent.startsWith('```json')) {
      cleanedContent = cleanedContent.replace(/^```json\s*/, '').replace(/\s*```$/, '');
    } else if (cleanedContent.startsWith('```')) {
      cleanedContent = cleanedContent.replace(/^```\s*/, '').replace(/\s*```$/, '');
    }
    
    // 替换 JavaScript 的 undefined 为 null
    cleanedContent = cleanedContent.replace(/:\s*undefined\s*([,}\]])/g, ': null$1');

    const result = JSON.parse(cleanedContent);
    
    // 如果返回的是对象包含数组，提取数组
    if (Array.isArray(result)) {
      return result;
    } else if (result.actions && Array.isArray(result.actions)) {
      return result.actions;
    } else if (result.actionGuidance && Array.isArray(result.actionGuidance)) {
      return result.actionGuidance;
    } else if (result.data && Array.isArray(result.data)) {
      return result.data;
    }
    
    return [];
  } catch (error) {
    console.error('DeepSeek API 调用失败:', error);
    return [];
  }
}

/**
 * 使用 DeepSeek API 生成同愿社区数据
 */
export async function generateCommunityDataWithDeepSeek(
  userWish: string,
  analysisResult: AnalysisResult
): Promise<any | null> {
  const systemPrompt = `你是 WishRelay 的同愿社区数据分析师。基于用户的心愿和分析结果，生成同愿社区的群体轨迹数据。

核心原则：
1. 展示群体轨迹的共同模式与多样性
2. 提供阶段性的路径演变数据
3. 展示下一步行动的多样性
4. 数据要真实可信，体现目标的连续性

返回格式（纯JSON对象）:
{
  "pathData": [
    {
      "stage": "阶段名称（如：初期探索）",
      "description": "阶段特征描述",
      "percentage": 数字（0-100，所有阶段加起来100）
    }
  ],
  "nextActions": [
    {
      "action": "具体行动（如：参加相关课程）",
      "count": 数字（多少人选择这个行动）
    }
  ],
  "totalUsers": 数字（模拟的总用户数，建议100-500之间）
}

要求：
1. pathData 包含 3-5 个阶段，体现目标的演变过程
2. nextActions 包含 4-6 个不同的下一步选择
3. 数据要符合真实的分布规律（不是平均分配）
4. 考虑心愿类型（${analysisResult.type}）和状态（${analysisResult.status}）`;

  const messages: DeepSeekMessage[] = [
    {
      role: 'system',
      content: systemPrompt
    },
    {
      role: 'user',
      content: `用户心愿：${userWish}\n分析结果：类型=${analysisResult.type}, 状态=${analysisResult.status}, 情感=${analysisResult.emotion}`
    }
  ];

  try {
    const response = await fetch(DEEPSEEK_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${DEEPSEEK_API_KEY}`
      },
      body: JSON.stringify({
        model: DEEPSEEK_MODEL,
        messages: messages,
        temperature: 0.7,
        max_tokens: 1000,
        response_format: { type: 'json_object' }
      })
    });

    if (!response.ok) {
      throw new Error(`DeepSeek API 错误: ${response.status}`);
    }

    const data: DeepSeekResponse = await response.json();
    const content = data.choices[0]?.message?.content;

    if (!content) {
      throw new Error('DeepSeek API 返回内容为空');
    }

    // 清理可能的格式问题
    let cleanedContent = content.trim();
    if (cleanedContent.startsWith('```json')) {
      cleanedContent = cleanedContent.replace(/^```json\s*/, '').replace(/\s*```$/, '');
    } else if (cleanedContent.startsWith('```')) {
      cleanedContent = cleanedContent.replace(/^```\s*/, '').replace(/\s*```$/, '');
    }
    
    // 替换 JavaScript 的 undefined 为 null
    cleanedContent = cleanedContent.replace(/:\s*undefined\s*([,}\]])/g, ': null$1');

    const result = JSON.parse(cleanedContent);
    
    // 验证返回的数据结构
    if (result.pathData && result.nextActions && result.totalUsers) {
      return result;
    }
    
    return null;
  } catch (error) {
    console.error('DeepSeek API 调用失败:', error);
    return null;
  }
}