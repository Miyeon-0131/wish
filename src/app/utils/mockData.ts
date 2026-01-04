import type { AnalysisResult } from '../components/WishAnalysis';
import type { RelayUser } from '../components/WishRelay';
import type { PathData, NextAction } from '../components/SimilarWishes';
import type { Action } from '../components/ActionGuidance';
import { 
  analyzeWishWithDeepSeek, 
  generateRelayUsersWithDeepSeek, 
  generateActionGuidanceWithDeepSeek,
  generateCommunityDataWithDeepSeek,
  USE_REAL_API 
} from './deepseekAPI';

/**
 * 分析用户心愿
 * 如果启用了 DeepSeek API，使用真实AI分析；否则使用模拟数据
 */
export async function analyzeWish(wish: string): Promise<AnalysisResult> {
  // 如果启用了真实API，调用 DeepSeek
  if (USE_REAL_API) {
    return await analyzeWishWithDeepSeek(wish);
  }
  
  // 否则使用模拟数据（简单的关键词匹配）
  return analyzeWishMock(wish);
}

/**
 * 模拟AI分析（关键词匹配）
 */
function analyzeWishMock(wish: string): AnalysisResult {
  // 简单的关键词匹配模拟 AI 分析
  const wishLower = wish.toLowerCase();
  
  let type = '生活方向';
  let status = '探索中';
  let achievement: string | undefined;
  let confidence: 'high' | 'medium' | 'low' = 'medium';
  let emotion = '期待与不确定';

  // 识别类型
  if (wishLower.includes('大学') || wishLower.includes('申请') || wishLower.includes('学习') || 
      wishLower.includes('考研') || wishLower.includes('ucla') || wishLower.includes('转专业')) {
    type = '学习发展';
  } else if (wishLower.includes('迷茫') || wishLower.includes('焦虑') || wishLower.includes('压力') ||
             wishLower.includes('不确定')) {
    type = '心理状态';
  }

  // 识别状态
  if (wishLower.includes('已经') || wishLower.includes('完成') || wishLower.includes('考上') ||
      wishLower.includes('成功')) {
    status = '已完成';
    confidence = 'high';
    emotion = '成就感中带有迷茫';
  } else if (wishLower.includes('想') || wishLower.includes('希望') || wishLower.includes('打算')) {
    status = '计划中';
    emotion = '期待与焦虑并存';
  } else if (wishLower.includes('转') || wishLower.includes('改变') || wishLower.includes('换')) {
    status = '转换期';
    emotion = '勇气与不安交织';
  }

  // 推断隐性成就
  if (wishLower.includes('考上') || wishLower.includes('已经')) {
    if (wishLower.includes('大学')) {
      achievement = '成功考入目标大学（推断完成高中学习目标）';
      confidence = 'high';
    } else if (wishLower.includes('ucla')) {
      achievement = '获得 UCLA 录取资格（推断完成申请准备）';
      confidence = 'high';
    }
  } else if (wishLower.includes('转专业')) {
    achievement = '已进入大学并适应基础学习';
    confidence = 'medium';
  } else if (wishLower.includes('申请')) {
    achievement = '具备申请意识和基础条件';
    confidence = 'low';
  }

  return { type, status, achievement, confidence, emotion };
}

/**
 * 获取关联用户
 * 如果启用了 DeepSeek API，使用真实数据；否则使用模拟数据
 */
export async function getRelayUsers(
  wishType: string, 
  userWish?: string, 
  analysisResult?: AnalysisResult
): Promise<RelayUser[]> {
  // 如果启用了真实API且有必要参数，调用 DeepSeek
  if (USE_REAL_API && userWish && analysisResult) {
    const result = await generateRelayUsersWithDeepSeek(userWish, analysisResult);
    return result.length > 0 ? result : getRelayUsersMock(wishType);
  }
  
  // 否则使用模拟数据
  return getRelayUsersMock(wishType);
}

/**
 * 模拟关联用户数据
 */
function getRelayUsersMock(wishType: string): RelayUser[] {
  const relayUserTemplates = {
    '学习发展': [
      {
        id: '1',
        previousWish: '我很想申请 Stanford，但 GPA 不够理想',
        currentWish: '探索其他名校的特色项目，发现了更适合自己的方向',
        timeGap: '1年后',
        similarity: 0.87
      },
      {
        id: '2',
        previousWish: '刚考上梦校，但对专业不太满意',
        currentWish: '通过辅修和实习，找到了真正感兴趣的交叉领域',
        timeGap: '8个月后',
        similarity: 0.92
      },
      {
        id: '3',
        previousWish: '不知道考研还是直接工作',
        currentWish: '先工作一年后，更清楚自己需要什么样的研究生项目',
        timeGap: '1.5年后',
        similarity: 0.79
      }
    ],
    '心理状态': [
      {
        id: '4',
        previousWish: '达成目标后感到空虚和迷茫',
        currentWish: '学会接受迷茫，开始探索更多元的人生可能性',
        timeGap: '6个月后',
        similarity: 0.85
      },
      {
        id: '5',
        previousWish: '对未来充满焦虑，不知道方向在哪',
        currentWish: '通过小步尝试，逐渐建立起对不确定性的承受力',
        timeGap: '4个月后',
        similarity: 0.88
      },
      {
        id: '6',
        previousWish: '总是和别人比较，感觉自己很失败',
        currentWish: '关注自己的成长节奏，找到了内心的平静',
        timeGap: '10个月后',
        similarity: 0.81
      }
    ],
    '生活方向': [
      {
        id: '7',
        previousWish: '不知道自己真正想要什么',
        currentWish: '通过各种体验，逐渐明确了几个感兴趣的方向',
        timeGap: '7个月后',
        similarity: 0.83
      },
      {
        id: '8',
        previousWish: '纠结于多个选择，害怕做错决定',
        currentWish: '明白了没有完美选择，关键是在选择后全力以赴',
        timeGap: '5个月后',
        similarity: 0.86
      }
    ]
  };

  return relayUserTemplates[wishType as keyof typeof relayUserTemplates] || 
         relayUserTemplates['生活方向'];
}

export async function getSimilarWishesData(
  wishType: string,
  userWish?: string,
  analysisResult?: AnalysisResult
): Promise<{
  pathData: PathData[];
  nextActions: NextAction[];
  totalUsers: number;
}> {
  // 如果启用了真实API且有必要参数，调用 DeepSeek
  if (USE_REAL_API && userWish && analysisResult) {
    const result = await generateCommunityDataWithDeepSeek(userWish, analysisResult);
    if (result) {
      return result;
    }
  }
  
  // 否则使用模拟数据
  return getSimilarWishesDataMock(wishType);
}

function getSimilarWishesDataMock(wishType: string): {
  pathData: PathData[];
  nextActions: NextAction[];
  totalUsers: number;
} {
  const templates = {
    '学习发展': {
      pathData: [
        { stage: '正在申请/准备中', percentage: 35, count: 127 },
        { stage: '已达成，探索新方向', percentage: 42, count: 152 },
        { stage: '调整目标，转换路径', percentage: 23, count: 83 }
      ],
      nextActions: [
        { action: '了解不同学校/专业的真实体验', frequency: 89 },
        { action: '与学长学姐交流获取一手信息', frequency: 67 },
        { action: '尝试相关实习或项目，验证兴趣', frequency: 54 }
      ],
      totalUsers: 362
    },
    '心理状态': {
      pathData: [
        { stage: '感到焦虑迷茫', percentage: 48, count: 156 },
        { stage: '寻求改变和突破', percentage: 31, count: 101 },
        { stage: '逐渐适应和接纳', percentage: 21, count: 68 }
      ],
      nextActions: [
        { action: '记录情绪日记，观察自己的心理模式', frequency: 78 },
        { action: '尝试冥想或正念练习，提升觉察力', frequency: 62 },
        { action: '与信任的朋友或心理咨询师交流', frequency: 71 }
      ],
      totalUsers: 325
    },
    '生活方向': {
      pathData: [
        { stage: '完全不确定方向', percentage: 38, count: 119 },
        { stage: '有几个模糊想法', percentage: 44, count: 138 },
        { stage: '正在验证和调整', percentage: 18, count: 56 }
      ],
      nextActions: [
        { action: '给自己 3 个月时间，体验不同领域', frequency: 71 },
        { action: '列出 5 件让自己感到充实的事情', frequency: 65 },
        { action: '降低期待，从小目标开始尝试', frequency: 58 }
      ],
      totalUsers: 313
    }
  };

  return templates[wishType as keyof typeof templates] || templates['生活方向'];
}

export async function getActionGuidance(
  wishType: string,
  userWish?: string,
  analysisResult?: AnalysisResult
): Promise<Action[]> {
  // 如果启用了真实API且有必要参数，调用 DeepSeek
  if (USE_REAL_API && userWish && analysisResult) {
    const result = await generateActionGuidanceWithDeepSeek(userWish, analysisResult);
    return result.length > 0 ? result : getActionGuidanceMock(wishType);
  }
  
  // 否则使用模拟数据
  return getActionGuidanceMock(wishType);
}

/**
 * 模拟行动指导数据
 */
function getActionGuidanceMock(wishType: string): Action[] {
  const templates = {
    '学习发展': [
      {
        title: '信息收集：建立真实认知',
        description: '通过知乎、小红书、学校论坛，收集 10+ 个真实案例，了解不同路径的优劣和代价',
        effort: 'low' as const
      },
      {
        title: '低成本验证：参加体验活动',
        description: '参加目标领域的线上讲座、开放日或暑期项目，用 1-2 周时间获得直观感受',
        effort: 'medium' as const
      },
      {
        title: '建立连接：寻找过来人',
        description: '通过校友网络、LinkedIn 找到 2-3 位相关经历者，进行 30 分钟深度访谈',
        effort: 'medium' as const
      }
    ],
    '心理状态': [
      {
        title: '情绪追踪：记录心理变化',
        description: '每天花 5 分钟记录情绪和想法，一周后回顾，找到焦虑的具体触发点',
        effort: 'low' as const
      },
      {
        title: '认知重构：挑战负面想法',
        description: '当感到焦虑时，写下担心的事和最坏结果，评估真实概率和应对方案',
        effort: 'low' as const
      },
      {
        title: '身心练习：建立稳定感',
        description: '每天 10 分正念呼吸或散步，帮助身体建立应对不确定性的韧性',
        effort: 'low' as const
      }
    ],
    '生活方向': [
      {
        title: '探索日志：发现真实兴趣',
        description: '每周尝试一个新活动或领域（阅读/运动/志愿者），记录感受和能量变化',
        effort: 'low' as const
      },
      {
        title: '价值观澄清：问自己 5 个问题',
        description: '什么让我感到充实？我擅长什么？我在意什么？我想成为怎样的人？三年后想达成什么？',
        effort: 'low' as const
      },
      {
        title: '小步实验：设定 30 天挑战',
        description: '选择一个感兴趣的方向，投入 30 天深度体验，用实践验证而非空想',
        effort: 'medium' as const
      }
    ]
  };

  return templates[wishType as keyof typeof templates] || templates['生活方向'];
}