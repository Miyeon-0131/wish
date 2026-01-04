import { Action } from '../components/ActionGuidance';

export interface ActionPlanItem {
  id: string;
  wish: string;
  action: Action;
  savedAt: string;
  completed: boolean;
}

const STORAGE_KEY = 'wishrelay_action_plans';

// 保存行动计划项
export function saveActionPlan(wish: string, action: Action): void {
  const plans = getActionPlans();
  const newPlan: ActionPlanItem = {
    id: `plan_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    wish,
    action,
    savedAt: new Date().toISOString(),
    completed: false,
  };
  
  plans.unshift(newPlan); // 添加到开头
  localStorage.setItem(STORAGE_KEY, JSON.stringify(plans));
}

// 批量保存行动计划
export function saveActionPlans(wish: string, actions: Action[]): void {
  const plans = getActionPlans();
  const newPlans = actions.map(action => ({
    id: `plan_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    wish,
    action,
    savedAt: new Date().toISOString(),
    completed: false,
  }));
  
  const updatedPlans = [...newPlans, ...plans];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedPlans));
}

// 获取所有行动计划
export function getActionPlans(): ActionPlanItem[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return [];
    return JSON.parse(stored);
  } catch (error) {
    console.error('Failed to load action plans:', error);
    return [];
  }
}

// 切换行动计划完成状态
export function toggleActionPlanCompletion(planId: string): void {
  const plans = getActionPlans();
  const updatedPlans = plans.map(plan =>
    plan.id === planId ? { ...plan, completed: !plan.completed } : plan
  );
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedPlans));
}

// 删除行动计划项
export function deleteActionPlan(planId: string): void {
  const plans = getActionPlans();
  const updatedPlans = plans.filter(plan => plan.id !== planId);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedPlans));
}

// 清空所有行动计划
export function clearActionPlans(): void {
  localStorage.removeItem(STORAGE_KEY);
}

// 获取未完成的行动计划数量
export function getPendingActionCount(): number {
  const plans = getActionPlans();
  return plans.filter(plan => !plan.completed).length;
}
