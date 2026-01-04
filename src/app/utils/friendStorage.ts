/**
 * 好友关系本地存储管理
 */

import { RelayUser } from '../components/WishRelay';

export interface Friend extends RelayUser {
  addedAt: string;
  chatHistory: ChatMessage[];
}

export interface ChatMessage {
  id: string;
  senderId: string; // 'me' 或 friend.id
  content: string;
  timestamp: string;
}

const STORAGE_KEY = 'wishrelay_friends';

/**
 * 获取所有好友
 */
export function getFriends(): Friend[] {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (data) {
      return JSON.parse(data);
    }
  } catch (error) {
    console.error('获取好友列表失败:', error);
  }
  return [];
}

/**
 * 添加好友
 */
export function addFriend(user: RelayUser): Friend {
  const friends = getFriends();
  
  // 检查是否已经是好友
  const existingFriend = friends.find(f => f.id === user.id);
  if (existingFriend) {
    return existingFriend;
  }
  
  const newFriend: Friend = {
    ...user,
    addedAt: new Date().toISOString(),
    chatHistory: [],
  };
  
  friends.push(newFriend);
  saveFriends(friends);
  
  return newFriend;
}

/**
 * 检查是否已是好友
 */
export function isFriend(userId: string): boolean {
  const friends = getFriends();
  return friends.some(f => f.id === userId);
}

/**
 * 获取好友信息
 */
export function getFriend(userId: string): Friend | null {
  const friends = getFriends();
  return friends.find(f => f.id === userId) || null;
}

/**
 * 添加聊天消息
 */
export function addChatMessage(friendId: string, message: ChatMessage): void {
  const friends = getFriends();
  const friend = friends.find(f => f.id === friendId);
  
  if (friend) {
    friend.chatHistory.push(message);
    saveFriends(friends);
  }
}

/**
 * 获取聊天历史
 */
export function getChatHistory(friendId: string): ChatMessage[] {
  const friend = getFriend(friendId);
  return friend?.chatHistory || [];
}

/**
 * 保存好友列表
 */
function saveFriends(friends: Friend[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(friends));
  } catch (error) {
    console.error('保存好友列表失败:', error);
  }
}

/**
 * 删除好友
 */
export function removeFriend(userId: string): void {
  const friends = getFriends();
  const filteredFriends = friends.filter(f => f.id !== userId);
  saveFriends(filteredFriends);
}
