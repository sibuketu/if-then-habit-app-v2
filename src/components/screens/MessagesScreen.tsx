import React, { useEffect, useState } from 'react';
import { Send, MessageSquare, Bell, Settings, Clock } from 'lucide-react';

interface Message {
  id: string;
  type: 'notification' | 'system' | 'achievement' | 'reminder';
  title: string;
  content: string;
  timestamp: string;
  read: boolean;
  priority: 'low' | 'medium' | 'high';
  action?: { type: 'link' | 'button'; label: string; url?: string };
}

const MessagesScreen: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [selectedFilter, setSelectedFilter] =
    useState<'all' | 'unread' | 'notifications' | 'achievements'>('all');
  const [showCompose, setShowCompose] = useState(false);
  const [newMessage, setNewMessage] = useState<{
    title: string;
    content: string;
    type: Message['type'];
    priority: Message['priority'];
  }>({
    title: '',
    content: '',
    type: 'notification',
    priority: 'medium',
  });

  useEffect(() => {
    const sample: Message[] = [
      {
        id: '1',
        type: 'achievement',
        title: '🎉 連続達成記録更新！',
        content: '朝の運動を7日間連続で達成しました。素晴らしい継続力です！',
        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
        read: false,
        priority: 'high',
        action: { type: 'button', label: '詳細を見る' },
      },
      {
        id: '2',
        type: 'notification',
        title: '⏰ 習慣の時間です',
        content: '「読書」の時間になりました。今日も頑張りましょう！',
        timestamp: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
        read: true,
        priority: 'medium',
        action: { type: 'link', label: '記録する', url: '/records' },
      },
      {
        id: '3',
        type: 'system',
        title: '📊 週間レポート',
        content: '今週の習慣達成率は85%でした。前週より5%向上しています！',
        timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
        read: true,
        priority: 'low',
      },
      {
        id: '4',
        type: 'reminder',
        title: '💡 習慣のヒント',
        content:
          '習慣を継続するコツ：小さな目標から始めて、徐々にレベルアップしましょう。',
        timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
        read: false,
        priority: 'medium',
      },
      {
        id: '5',
        type: 'achievement',
        title: '🏅 新しい記録達成！',
        content:
          '「水分補給」で1日8杯の目標を達成しました。健康管理が順調です。',
        timestamp: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
        read: true,
        priority: 'high',
      },
    ];
    setMessages(sample);
  }, []);

  const filteredMessages = messages.filter((m) => {
    if (selectedFilter === 'unread') return !m.read;
    if (selectedFilter === 'notifications') return m.type === 'notification' || m.type === 'reminder';
    if (selectedFilter === 'achievements') return m.type === 'achievement';
    return true;
  });

  const markAsRead = (id: string) =>
    setMessages((prev) => prev.map((m) => (m.id === id ? { ...m, read: true } : m)));

  const markAllAsRead = () => setMessages((prev) => prev.map((m) => ({ ...m, read: true })));
  const deleteMessage = (id: string) => setMessages((prev) => prev.filter((m) => m.id !== id));

  const handleSendMessage = () => {
    if (!newMessage.title.trim() || !newMessage.content.trim()) return;
    const m: Message = {
      id: Date.now().toString(),
      ...newMessage,
      timestamp: new Date().toISOString(),
      read: false,
    };
    setMessages((prev) => [m, ...prev]);
    setNewMessage({ title: '', content: '', type: 'notification', priority: 'medium' });
    setShowCompose(false);
  };

  const getMessageIcon = (type: Message['type']) => {
    switch (type) {
      case 'notification': return <Bell className="w-5 h-5 text-blue-600" />;
      case 'system': return <Settings className="w-5 h-5 text-gray-600" />;
      case 'achievement': return <MessageSquare className="w-5 h-5 text-yellow-600" />;
      case 'reminder': return <Clock className="w-5 h-5 text-green-600" />;
      default: return <MessageSquare className="w-5 h-5 text-gray-600" />;
    }
  };

  const getPriorityColor = (p: Message['priority']) =>
    p === 'high' ? 'border-l-4 border-l-red-500'
      : p === 'medium' ? 'border-l-4 border-l-yellow-500'
      : 'border-l-4 border-l-green-500';

  const formatTimestamp = (ts: string) => {
    const d = new Date(ts);
    const now = new Date();
    const diffHours = (now.getTime() - d.getTime()) / (1000 * 60 * 60);
    if (diffHours < 1) return '数分前';
    if (diffHours < 24) return `${Math.floor(diffHours)}時間前`;
    return d.toLocaleDateString('ja-JP');
    };

  const unreadCount = messages.filter((m) => !m.read).length;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <h1 className="text-2xl font-bold text-gray-900">メッセージ</h1>
            <div className="flex items-center gap-4">
              {unreadCount > 0 && (
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                  {unreadCount}件未読
                </span>
              )}
            <button
                onClick={() => setShowCompose(true)}
                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
                <Send className="w-4 h-4 mr-2" />
                新規作成
            </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Filters */}
        <div className="mb-6">
          <div className="flex items-center justify-between">
            <div className="flex gap-2">
              {(['all','unread','notifications','achievements'] as const).map((f) => (
                <button
                  key={f}
                  onClick={() => setSelectedFilter(f)}
                  className={`px-4 py-2 text-sm font-medium rounded-md ${
                    selectedFilter === f ? 'bg-blue-100 text-blue-700' : 'bg-white text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  {f === 'all' ? '全て' : f === 'unread' ? '未読' : f === 'notifications' ? '通知' : '達成'}
                </button>
              ))}
            </div>
            {unreadCount > 0 && (
              <button onClick={markAllAsRead} className="text-sm text-blue-600 hover:text-blue-800">
                全て既読にする
              </button>
          )}
        </div>
      </div>

        {/* List */}
        <div className="space-y-4">
          {filteredMessages.map((m) => (
            <div
              key={m.id}
              className={`bg-white rounded-lg shadow p-6 ${getPriorityColor(m.priority)} ${!m.read ? 'ring-2 ring-blue-200' : ''}`}
            >
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0">{getMessageIcon(m.type)}</div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-medium text-gray-900">{m.title}</h3>
                    <span className="text-sm text-gray-500">{formatTimestamp(m.timestamp)}</span>
              </div>
                  <p className="mt-1 text-sm text-gray-700 whitespace-pre-wrap">{m.content}</p>

                  <div className="mt-3 flex items-center gap-3">
                    {!m.read && (
                      <button onClick={() => markAsRead(m.id)} className="text-sm text-blue-600 hover:text-blue-800">
                        既読にする
      </button>
                    )}
                    <button onClick={() => deleteMessage(m.id)} className="text-sm text-red-600 hover:text-red-800">
                      削除
          </button>
                    {m.action && m.action.type === 'link' && m.action.url && (
                      <a href={m.action.url} className="text-sm text-blue-600 hover:text-blue-800">
                        {m.action.label}
                      </a>
                    )}
                    {m.action && m.action.type === 'button' && (
                      <button 
                        onClick={() => {
                          // アクションボタンの処理を追加
                          console.log('Action button clicked:', m.action);
                        }}
                        className="text-sm text-blue-600 hover:text-blue-800"
                      >
                        {m.action.label}
                      </button>
                    )}
            </div>
                </div>
              </div>
            </div>
                  ))}
                </div>
                
        {/* Compose Modal */}
        {showCompose && (
          <div className="fixed inset-0 bg-black/30 z-50 grid place-items-center p-4">
            <div className="bg-white rounded-xl shadow-xl w-full max-w-lg p-6">
              <h3 className="text-lg font-medium mb-4">メッセージを作成</h3>
              <div className="grid gap-3">
                  <input
                  className="w-full border rounded px-3 py-2"
                  placeholder="タイトル"
                  value={newMessage.title}
                  onChange={(e) => setNewMessage((s) => ({ ...s, title: e.target.value }))}
                />
                <textarea
                  className="w-full border rounded px-3 py-2 min-h-[120px]"
                  placeholder="内容"
                  value={newMessage.content}
                  onChange={(e) => setNewMessage((s) => ({ ...s, content: e.target.value }))}
                />
                <div className="flex gap-3">
                  <select
                    className="border rounded px-3 py-2"
                    value={newMessage.type}
                    onChange={(e) => setNewMessage((s) => ({ ...s, type: e.target.value as Message['type'] }))}
                  >
                    <option value="notification">通知</option>
                    <option value="system">システム</option>
                    <option value="achievement">達成</option>
                    <option value="reminder">リマインダー</option>
                  </select>
                  <select
                    className="border rounded px-3 py-2"
                    value={newMessage.priority}
                    onChange={(e) => setNewMessage((s) => ({ ...s, priority: e.target.value as Message['priority'] }))}
                  >
                    <option value="low">低</option>
                    <option value="medium">中</option>
                    <option value="high">高</option>
                  </select>
                </div>
              </div>
              <div className="mt-5 flex justify-end gap-3">
                <button onClick={() => setShowCompose(false)} className="px-4 py-2 rounded bg-gray-100">
                  キャンセル
                </button>
                <button onClick={handleSendMessage} className="px-4 py-2 rounded bg-blue-600 text-white">
                  送信
                </button>
            </div>
          </div>
        </div>
      )}
      </main>
    </div>
  );
};

export default MessagesScreen;