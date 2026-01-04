import { useState, useEffect, useRef } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { ArrowLeft, Send } from 'lucide-react';
import { RelayUser } from './WishRelay';
import { getAvatarForUser, getUserProfile } from '../utils/userStorage';
import { addChatMessage, getChatHistory, ChatMessage } from '../utils/friendStorage';
import { callDeepSeekAPI } from '../utils/deepseekAPI';
import { toast } from 'sonner';

interface ChatViewProps {
  user: RelayUser;
  onBack: () => void;
}

export function ChatView({ user, onBack }: ChatViewProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputText, setInputText] = useState('');
  const [isSending, setIsSending] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  const userAvatar = getAvatarForUser(user.id);
  const myProfile = getUserProfile();
  const myAvatar = myProfile?.avatar || '🌟';

  useEffect(() => {
    // 加载聊天历史
    const history = getChatHistory(user.id);
    setMessages(history);
    
    // 如果是第一次聊天，发送欢迎消息
    if (history.length === 0) {
      const welcomeMessage: ChatMessage = {
        id: Date.now().toString(),
        senderId: user.id,
        content: `你好！我看到你的心愿和我之前的经历很相似，很高兴能和你交流 😊`,
        timestamp: new Date().toISOString(),
      };
      setMessages([welcomeMessage]);
      addChatMessage(user.id, welcomeMessage);
    }
  }, [user.id]);

  useEffect(() => {
    // 自动滚动到底部
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async () => {
    if (!inputText.trim() || isSending) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      senderId: 'me',
      content: inputText.trim(),
      timestamp: new Date().toISOString(),
    };

    // 添加用户消息
    setMessages(prev => [...prev, userMessage]);
    addChatMessage(user.id, userMessage);
    setInputText('');
    setIsSending(true);

    try {
      // 构建对话上下文
      const conversationHistory = [...messages, userMessage]
        .map(msg => ({
          role: msg.senderId === 'me' ? 'user' : 'assistant',
          content: msg.content,
        }));

      // 构建系统提示词
      const systemPrompt = `你是一个经历过心愿转变的人，你的背景如下：
- 曾经的心愿：${user.previousWish}
- 现在的心愿：${user.currentWish}
- 转变时间：${user.timeGap}

请以这个角色的身份，用温暖、真诚、支持的语气和用户聊天。分享你的经验和感受，但不要说教。回复要简洁（2-3句话），自然，像朋友一样。使用emoji让对话更亲切。`;

      // 调用 DeepSeek API
      const response = await callDeepSeekAPI(
        conversationHistory,
        systemPrompt
      );

      // 添加 AI 回复
      const aiMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        senderId: user.id,
        content: response,
        timestamp: new Date().toISOString(),
      };

      setMessages(prev => [...prev, aiMessage]);
      addChatMessage(user.id, aiMessage);
    } catch (error) {
      console.error('发送消息失败:', error);
      toast.error('消息发送失败，请重试');
    } finally {
      setIsSending(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-12rem)]">
      {/* Header */}
      <div className="flex items-center gap-3 pb-4">
        <Button
          variant="ghost"
          size="sm"
          onClick={onBack}
          className="hover:bg-purple-50"
        >
          <ArrowLeft className="w-4 h-4 mr-1" />
          返回
        </Button>
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center text-lg">
            {userAvatar}
          </div>
          <div>
            <p className="text-sm font-medium">匿名用户 #{user.id.slice(0, 6)}</p>
            <p className="text-xs text-gray-500">{user.timeGap}</p>
          </div>
        </div>
      </div>

      {/* Messages */}
      <Card className="flex-1 overflow-y-auto p-4 space-y-4 mb-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex gap-2 ${message.senderId === 'me' ? 'flex-row-reverse' : 'flex-row'}`}
          >
            <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
              message.senderId === 'me' 
                ? 'bg-gradient-to-br from-blue-400 to-cyan-400' 
                : 'bg-gradient-to-br from-purple-400 to-pink-400'
            }`}>
              {message.senderId === 'me' ? (
                typeof myAvatar === 'string' && myAvatar.startsWith('data:image/') ? (
                  <img src={myAvatar} alt="Me" className="w-full h-full object-cover rounded-full" />
                ) : (
                  <span className="text-lg">{myAvatar}</span>
                )
              ) : (
                <span className="text-lg">{userAvatar}</span>
              )}
            </div>
            <div
              className={`max-w-[70%] rounded-lg px-4 py-2 ${
                message.senderId === 'me'
                  ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white'
                  : 'bg-gray-100 text-gray-900'
              }`}
            >
              <p className="text-sm whitespace-pre-wrap break-words">{message.content}</p>
              <p className={`text-xs mt-1 ${
                message.senderId === 'me' ? 'text-blue-100' : 'text-gray-500'
              }`}>
                {new Date(message.timestamp).toLocaleTimeString('zh-CN', {
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </p>
            </div>
          </div>
        ))}
        {isSending && (
          <div className="flex gap-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center text-lg">
              {userAvatar}
            </div>
            <div className="bg-gray-100 rounded-lg px-4 py-2">
              <div className="flex gap-1">
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </Card>

      {/* Input */}
      <div className="flex gap-2">
        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="输入消息..."
          disabled={isSending}
          className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent disabled:bg-gray-50 disabled:text-gray-500"
        />
        <Button
          onClick={handleSend}
          disabled={!inputText.trim() || isSending}
          className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white px-6"
        >
          <Send className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}
