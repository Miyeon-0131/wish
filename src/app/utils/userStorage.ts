/**
 * 用户信息本地存储管理
 */

export interface UserProfile {
  username: string;
  avatar: string; // 头像：表情符号或 base64 格式的图片
  createdAt: string;
}

const STORAGE_KEY = 'wishrelay_user_profile';

/**
 * 获取用户信息
 */
export function getUserProfile(): UserProfile | null {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (data) {
      return JSON.parse(data);
    }
  } catch (error) {
    console.error('获取用户信息失败:', error);
  }
  return null;
}

/**
 * 保存用户信息
 */
export function saveUserProfile(profile: UserProfile): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
  } catch (error) {
    console.error('保存用户信息失败:', error);
  }
}

/**
 * 更新用户信息
 */
export function updateUserProfile(updates: Partial<UserProfile>): UserProfile {
  const currentProfile = getUserProfile();
  const newProfile: UserProfile = {
    username: updates.username ?? currentProfile?.username ?? '心愿使者',
    avatar: updates.avatar ?? currentProfile?.avatar ?? '🌟',
    createdAt: currentProfile?.createdAt ?? new Date().toISOString(),
  };
  saveUserProfile(newProfile);
  return newProfile;
}

/**
 * 清除用户信息
 */
export function clearUserProfile(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error('清除用户信息失败:', error);
  }
}

/**
 * 默认头像列表
 */
export const DEFAULT_AVATARS = [
  '🌟', '✨', '💫', '⭐', '🌈', 
  '🦄', '🎨', '🎭', '🎪', '🎯',
  '🌸', '🌺', '🌻', '🌼', '🌷',
  '🐱', '🐶', '🐰', '🦊', '🐻',
  '🎈', '🎀', '🎁', '🎊', '🎉',
];

/**
 * 根据用户ID生成一个稳定的emoji头像
 * 同一个ID总是返回同一个emoji
 */
export function getAvatarForUser(userId: string): string {
  // 使用简单的哈希函数来确保同一个ID总是得到同一个头像
  let hash = 0;
  for (let i = 0; i < userId.length; i++) {
    hash = ((hash << 5) - hash) + userId.charCodeAt(i);
    hash = hash & hash; // Convert to 32bit integer
  }
  const index = Math.abs(hash) % DEFAULT_AVATARS.length;
  return DEFAULT_AVATARS[index];
}