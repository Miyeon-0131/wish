/**
 * 心愿历史记录管理
 */

import { AnalysisResult } from '../components/WishAnalysis';

export interface WishHistoryItem {
  id: string;
  wish: string;
  analysis: AnalysisResult;
  timestamp: string;
}

const HISTORY_STORAGE_KEY = 'wishrelay_history';
const MAX_HISTORY_ITEMS = 50; // 最多保存50条历史记录

/**
 * 获取心愿历史记录
 */
export function getWishHistory(): WishHistoryItem[] {
  try {
    const data = localStorage.getItem(HISTORY_STORAGE_KEY);
    if (data) {
      return JSON.parse(data);
    }
  } catch (error) {
    console.error('获取历史记录失败:', error);
  }
  return [];
}

/**
 * 保存心愿到历史记录
 */
export function saveWishToHistory(wish: string, analysis: AnalysisResult): void {
  try {
    const history = getWishHistory();
    const newItem: WishHistoryItem = {
      id: Date.now().toString(),
      wish,
      analysis,
      timestamp: new Date().toISOString(),
    };
    
    // 添加到数组开头
    history.unshift(newItem);
    
    // 限制最大数量
    if (history.length > MAX_HISTORY_ITEMS) {
      history.splice(MAX_HISTORY_ITEMS);
    }
    
    localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(history));
  } catch (error) {
    console.error('保存历史记录失败:', error);
  }
}

/**
 * 删除指定历史记录
 */
export function deleteWishHistory(id: string): void {
  try {
    const history = getWishHistory();
    const filtered = history.filter(item => item.id !== id);
    localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(filtered));
  } catch (error) {
    console.error('删除历史记录失败:', error);
  }
}

/**
 * 清空所有历史记录
 */
export function clearWishHistory(): void {
  try {
    localStorage.removeItem(HISTORY_STORAGE_KEY);
  } catch (error) {
    console.error('清空历史记录失败:', error);
  }
}

/**
 * 格式化时间戳
 */
export function formatTimestamp(timestamp: string): string {
  const date = new Date(timestamp);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) return '刚刚';
  if (diffMins < 60) return `${diffMins}分钟前`;
  if (diffHours < 24) return `${diffHours}小时前`;
  if (diffDays < 7) return `${diffDays}天前`;
  
  return date.toLocaleDateString('zh-CN', { 
    month: 'long', 
    day: 'numeric' 
  });
}
