import { useState, useEffect } from 'react';
import { WishInput } from './components/WishInput';
import { WishAnalysis, type AnalysisResult } from './components/WishAnalysis';
import { WishRelay, type RelayUser } from './components/WishRelay';
import { SimilarWishes } from './components/SimilarWishes';
import { ActionGuidance } from './components/ActionGuidance';
import { LoadingAnalysis } from './components/LoadingAnalysis';
import { LoadingRelay } from './components/LoadingRelay';
import { LoadingActions } from './components/LoadingActions';
import { LoadingCommunity } from './components/LoadingCommunity';
import { ApiStatusIndicator } from './components/ApiStatusIndicator';
import { UserAvatar } from './components/UserAvatar';
import { UserProfileForm } from './components/UserProfileForm';
import { ActionPlanButton } from './components/ActionPlanButton';
import { ActionPlanView } from './components/ActionPlanView';
import { UserDetailView } from './components/UserDetailView';
import { ChatView } from './components/ChatView';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './components/ui/tabs';
import { Button } from './components/ui/button';
import { ArrowLeft, Sparkles, Home } from 'lucide-react';
import {
  analyzeWish,
  getRelayUsers,
  getSimilarWishesData,
  getActionGuidance
} from './utils/mockData';
import { saveWishToHistory } from './utils/wishHistory';
import { getUserProfile } from './utils/userStorage';
import { Toaster } from 'sonner';

export default function App() {
  const [currentWish, setCurrentWish] = useState<string>('');
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [showResults, setShowResults] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [relayUsers, setRelayUsers] = useState<any[]>([]);
  const [similarData, setSimilarData] = useState<any>(null);
  const [actions, setActions] = useState<any[]>([]);
  const [showProfileForm, setShowProfileForm] = useState(false);
  const [showActionPlan, setShowActionPlan] = useState(false);
  const [selectedUser, setSelectedUser] = useState<RelayUser | null>(null);
  const [showUserDetail, setShowUserDetail] = useState(false);
  const [showChat, setShowChat] = useState(false);
  const [isLoadingRelay, setIsLoadingRelay] = useState(false);
  const [isLoadingCommunity, setIsLoadingCommunity] = useState(false);
  const [isLoadingActions, setIsLoadingActions] = useState(false);

  // 检查是否首次访问
  useEffect(() => {
    const profile = getUserProfile();
    if (!profile) {
      // 首次访问，自动显示个人资料设置
      setTimeout(() => {
        setShowProfileForm(true);
      }, 1000);
    }
  }, []);

  // 当分析结果变化时，加载相关数据
  useEffect(() => {
    if (analysisResult) {
      // 加载心愿接力数据
      setIsLoadingRelay(true);
      getRelayUsers(analysisResult.type, currentWish, analysisResult).then(users => {
        setRelayUsers(users);
        setIsLoadingRelay(false);
      });
      
      // 加载同愿社区数据
      setIsLoadingCommunity(true);
      getSimilarWishesData(analysisResult.type, currentWish, analysisResult).then(simData => {
        setSimilarData(simData);
        setIsLoadingCommunity(false);
      });
      
      // 加载行动建议数据
      setIsLoadingActions(true);
      getActionGuidance(analysisResult.type, currentWish, analysisResult).then(actionData => {
        setActions(actionData);
        setIsLoadingActions(false);
      });
      
      // 保存到历史记录
      saveWishToHistory(currentWish, analysisResult);
    }
  }, [analysisResult, currentWish]);

  const handleWishSubmit = (wish: string) => {
    setCurrentWish(wish);
    setIsAnalyzing(true);
    
    // 调用AI分析（支持真实API和模拟数据）
    analyzeWish(wish).then((result) => {
      setAnalysisResult(result);
      setIsAnalyzing(false);
      setShowResults(true);
    }).catch((error) => {
      console.error('分析失败:', error);
      setIsAnalyzing(false);
      // 可以添加错误提示
    });
  };

  const handleReset = () => {
    setShowResults(false);
    setCurrentWish('');
    setAnalysisResult(null);
    setIsAnalyzing(false);
    setRelayUsers([]);
    setSimilarData(null);
    setActions([]);
    setIsLoadingRelay(false);
    setIsLoadingCommunity(false);
    setIsLoadingActions(false);
    // 关闭所有弹窗
    setShowActionPlan(false);
    setShowProfileForm(false);
    setShowUserDetail(false);
    setShowChat(false);
  };

  const handleTitleClick = () => {
    // 点击标题回到首页
    handleReset();
  };

  const handleActionPlanClick = () => {
    // 打开行动计划，关闭个人资料
    setShowActionPlan(true);
    setShowProfileForm(false);
  };

  const handleProfileClick = () => {
    // 打开个人资料，关闭行动计划
    setShowProfileForm(true);
    setShowActionPlan(false);
  };

  const handleUserDetailClick = (user: RelayUser) => {
    setSelectedUser(user);
    setShowUserDetail(true);
  };

  const handleChatClick = (user: RelayUser) => {
    setSelectedUser(user);
    setShowChat(true);
  };

  // 决定主内容显示什么
  const getMainContent = () => {
    // 优先级：行动计划 > 个人资料 > 分析结果 > 首页
    if (showActionPlan) {
      return <ActionPlanView onBack={() => setShowActionPlan(false)} />;
    }
    
    if (showProfileForm) {
      return <UserProfileForm onComplete={() => setShowProfileForm(false)} />;
    }
    
    if (!showResults) {
      return (
        <div className="space-y-6">
          {/* Welcome Section */}
          <div className="text-center space-y-4 py-8">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 mb-4">
              <Sparkles className="w-10 h-10 text-white" />
            </div>
            <h2 className="text-2xl font-semibold text-gray-900">
              欢迎来到 WishRelay
            </h2>
            <p className="text-gray-600 max-w-md mx-auto leading-relaxed">
              一个以真实目标轨迹为基础的心理健康与决策支持工具
            </p>
            <div className="flex flex-wrap justify-center gap-2 pt-2">
              <span className="text-xs px-3 py-1 bg-purple-100 text-purple-700 rounded-full">
                目标不确定性管理
              </span>
              <span className="text-xs px-3 py-1 bg-pink-100 text-pink-700 rounded-full">
                真实轨迹连接
              </span>
              <span className="text-xs px-3 py-1 bg-blue-100 text-blue-700 rounded-full">
                心理支持
              </span>
            </div>
          </div>

          {/* Input Section */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <WishInput onSubmit={handleWishSubmit} />
          </div>

          {/* Loading State */}
          {isAnalyzing && (
            <LoadingAnalysis />
          )}

          {/* Info Cards */}
          {!isAnalyzing && (
            <div className="grid gap-4 pt-4">
              <div className="bg-white/60 backdrop-blur-sm rounded-lg p-4 border border-purple-100">
                <h3 className="font-medium text-purple-900 mb-2">🎯 不要求完整信息</h3>
                <p className="text-sm text-gray-600">
                  只需一句话描述你的状态，AI 会帮你提取可匹配的信号
                </p>
              </div>
              <div className="bg-white/60 backdrop-blur-sm rounded-lg p-4 border border-pink-100">
                <h3 className="font-medium text-pink-900 mb-2">🌱 关注过程与转变</h3>
                <p className="text-sm text-gray-600">
                  我们展示目标的连续性与阶段性，而非单点成功
                </p>
              </div>
              <div className="bg-white/60 backdrop-blur-sm rounded-lg p-4 border border-blue-100">
                <h3 className="font-medium text-blue-900 mb-2">💡 不确定性管理</h3>
                <p className="text-sm text-gray-600">
                  通过真实轨迹降低焦虑，提供决策支持而非单纯安慰
                </p>
              </div>
            </div>
          )}
        </div>
      );
    }
    
    return (
      <div className="space-y-6">
        {/* User's Wish Display */}
        <div className="bg-white rounded-xl shadow-sm p-5 border-l-4 border-purple-500">
          <p className="text-sm text-gray-500 mb-2">你的心愿</p>
          <p className="text-gray-900">{currentWish}</p>
        </div>

        {/* Analysis Result */}
        {analysisResult && (
          <WishAnalysis result={analysisResult} />
        )}

        {/* Tabs for different sections */}
        <Tabs defaultValue="relay" className="w-full">
          <TabsList className="grid w-full grid-cols-3 h-auto">
            <TabsTrigger value="relay" className="text-xs py-2">
              心愿接力
            </TabsTrigger>
            <TabsTrigger value="community" className="text-xs py-2">
              同愿社区
            </TabsTrigger>
            <TabsTrigger value="actions" className="text-xs py-2">
              行动建议
            </TabsTrigger>
          </TabsList>

          <div className="mt-6">
            <TabsContent value="relay" className="mt-0">
              {isLoadingRelay ? (
                <LoadingRelay />
              ) : (
                <WishRelay relayUsers={relayUsers} onUserClick={handleUserDetailClick} />
              )}
            </TabsContent>

            <TabsContent value="community" className="mt-0">
              {similarData ? (
                <SimilarWishes
                  pathData={similarData.pathData}
                  nextActions={similarData.nextActions}
                  totalUsers={similarData.totalUsers}
                />
              ) : (
                <LoadingCommunity />
              )}
            </TabsContent>

            <TabsContent value="actions" className="mt-0">
              {actions.length > 0 ? (
                <ActionGuidance actions={actions} currentWish={currentWish} />
              ) : (
                <LoadingActions />
              )}
            </TabsContent>
          </div>
        </Tabs>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
      <Toaster position="top-center" richColors />
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b sticky top-0 z-10">
        <div className="max-w-2xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <button 
              onClick={handleTitleClick}
              className="flex items-center gap-2 hover:opacity-80 transition-opacity"
              title="点击回到首页"
            >
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="font-semibold text-purple-900">WishRelay</h1>
                <p className="text-xs text-gray-600">心愿接力</p>
              </div>
            </button>
            <div className="flex items-center gap-2">
              <ActionPlanButton onClick={handleActionPlanClick} />
              <UserAvatar onEditClick={handleProfileClick} />
              <ApiStatusIndicator />
              {(showResults || showActionPlan || showProfileForm || showUserDetail || showChat) && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleReset}
                  className="text-gray-600"
                  title="回到首页"
                >
                  <Home className="w-4 h-4 mr-1" />
                  首页
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-2xl mx-auto px-4 py-6 pb-20">
        {showChat && selectedUser ? (
          <ChatView user={selectedUser} onBack={() => setShowChat(false)} />
        ) : showUserDetail && selectedUser ? (
          <UserDetailView 
            user={selectedUser} 
            onBack={() => setShowUserDetail(false)}
            onStartChat={handleChatClick}
          />
        ) : (
          getMainContent()
        )}
      </div>

      {/* Footer */}
      <div className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-sm border-t">
        <div className="max-w-2xl mx-auto px-4 py-3 text-center">
          <p className="text-xs text-gray-500">
            SCLS AI Camp × 微信小程序创新挑战赛
          </p>
        </div>
      </div>
    </div>
  );
}