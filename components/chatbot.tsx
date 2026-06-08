'use client';

import { useState, useRef, useEffect } from 'react';
import { Send, X, MessageCircle, Star, Trash2, Edit2, Check, XCircle } from 'lucide-react';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

interface ChatSession {
  id: string;
  name: string;
  isFavorite: boolean;
  preview: string;
  timestamp: Date;
}

const botResponses = [
  "Hai! Bagaimana saya bisa membantu Anda hari ini?",
  "Saya bisa membantu menjawab pertanyaan tentang kampanye marketing Anda.",
  "Apakah ada data atau metrik tertentu yang ingin Anda tanyakan?",
  "Saya dapat memberikan insights tentang performance kampanye Anda.",
  "Coba tanyakan tentang CTR, budget allocation, atau campaign performance!",
];

export function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [showRecent, setShowRecent] = useState(false);
  const [chatSessions, setChatSessions] = useState<ChatSession[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingName, setEditingName] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  // Initialize messages and chat sessions with timestamps after client mount
  useEffect(() => {
    const now = Date.now();
    setChatSessions([
      {
        id: '1',
        name: 'Campaign Performance Analysis',
        isFavorite: true,
        preview: 'Halo! Saya PulseAI Assistant...',
        timestamp: new Date(now - 2 * 60000),
      },
      {
        id: '2',
        name: 'Budget Optimization Tips',
        isFavorite: false,
        preview: 'Apakah Anda ingin melihat analisis...',
        timestamp: new Date(now - 1 * 3600000),
      },
      {
        id: '3',
        name: 'CTR Improvement Strategy',
        isFavorite: true,
        preview: 'Saya bisa membantu dengan insights...',
        timestamp: new Date(now - 1 * 86400000),
      },
    ]);

    setMessages([
      {
        id: '1',
        text: 'Halo! Saya PulseAI Assistant. Bagaimana saya bisa membantu Anda dengan kampanye marketing?',
        sender: 'bot',
        timestamp: new Date(now - 5 * 60000),
      },
      {
        id: '2',
        text: 'Apakah Anda ingin melihat analisis mendalam tentang performa campaign terbaru?',
        sender: 'bot',
        timestamp: new Date(now - 3 * 60000),
      },
      {
        id: '3',
        text: 'Saya bisa membantu dengan insights tentang CTR, conversion rate, atau optimasi budget.',
        sender: 'bot',
        timestamp: new Date(now - 1 * 60000),
      },
    ]);
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleRenameChat = (id: string, newName: string) => {
    setChatSessions((prev) =>
      prev.map((chat) => (chat.id === id ? { ...chat, name: newName } : chat))
    );
    setEditingId(null);
  };

  const handleDeleteChat = (id: string) => {
    setChatSessions((prev) => prev.filter((chat) => chat.id !== id));
  };

  const handleToggleFavorite = (id: string) => {
    setChatSessions((prev) =>
      prev.map((chat) => (chat.id === id ? { ...chat, isFavorite: !chat.isFavorite } : chat))
    );
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      text: input,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    // Simulate bot response delay
    setTimeout(() => {
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: botResponses[Math.floor(Math.random() * botResponses.length)],
        sender: 'bot',
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botMessage]);
      setIsLoading(false);
    }, 500);
  };

  return (
    <>
      {/* Recent Chats Panel */}
      {showRecent && (
        <div className="fixed bottom-24 right-4 lg:right-6 w-96 max-w-[calc(100vw-2rem)] h-125 card-glass rounded-xl shadow-2xl flex flex-col z-40 animate-in fade-in slide-in-from-bottom-5 duration-300 overflow-hidden">
          {/* Header */}
          <div className="flex items-center justify-between p-5 border-b border-white/10 bg-linear-to-r from-white/5 to-white/2">
            <h3 className="font-semibold text-foreground">Recent Chats</h3>
            <button
              onClick={() => setShowRecent(false)}
              className="p-2 hover:bg-white/10 rounded-lg transition-all duration-200"
              title="Close recent chats"
            >
              <X size={20} className="text-muted-foreground hover:text-foreground" />
            </button>
          </div>

          {/* Chat List */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {chatSessions.map((chat) => (
              <div
                key={chat.id}
                className="bg-white/5 border border-white/10 rounded-lg p-3 hover:bg-white/10 transition-all group"
              >
                {editingId === chat.id ? (
                  <div className="flex gap-2 mb-2">
                    <input
                      type="text"
                      value={editingName}
                      onChange={(e) => setEditingName(e.target.value)}
                      className="flex-1 bg-white/10 border border-white/20 rounded px-2 py-1 text-sm text-foreground focus:outline-none focus:border-primary/50"
                      autoFocus
                    />
                    <button
                      onClick={() => handleRenameChat(chat.id, editingName)}
                      className="p-1 hover:bg-white/10 rounded transition-colors"
                    >
                      <Check size={16} className="text-green-400" />
                    </button>
                    <button
                      onClick={() => setEditingId(null)}
                      className="p-1 hover:bg-white/10 rounded transition-colors"
                    >
                      <XCircle size={16} className="text-muted-foreground" />
                    </button>
                  </div>
                ) : (
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <h4 className="text-sm font-medium text-foreground truncate">{chat.name}</h4>
                      <p className="text-xs text-muted-foreground truncate mt-1">{chat.preview}</p>
                    </div>
                    <span className="text-xs text-muted-foreground whitespace-nowrap ml-2">
                      {chat.timestamp.toLocaleDateString('id-ID')}
                    </span>
                  </div>
                )}
                {editingId !== chat.id && (
                  <div className="flex gap-2 flex-wrap md:gap-3">
                    <button
                      onClick={() => {
                        setEditingId(chat.id);
                        setEditingName(chat.name);
                      }}
                      className="flex-1 min-w-17.5 text-xs px-2 py-2 md:py-1 bg-white/10 hover:bg-white/20 active:bg-white/30 rounded transition-colors flex items-center justify-center gap-1 text-foreground"
                      title="Rename this chat"
                    >
                      <Edit2 size={14} />
                      <span className="hidden sm:inline">Rename</span>
                    </button>
                    <button
                      onClick={() => handleToggleFavorite(chat.id)}
                      className="flex-1 min-w-17.5 text-xs px-2 py-2 md:py-1 bg-white/10 hover:bg-white/20 active:bg-white/30 rounded transition-colors flex items-center justify-center gap-1"
                      title={chat.isFavorite ? 'Remove from favorites' : 'Add to favorites'}
                    >
                      <Star size={14} className={chat.isFavorite ? 'fill-yellow-400 text-yellow-400' : 'text-muted-foreground'} />
                      <span className="hidden sm:inline">Favorite</span>
                    </button>
                    <button
                      onClick={() => handleDeleteChat(chat.id)}
                      className="flex-1 min-w-17.5 text-xs px-2 py-2 md:py-1 bg-white/10 hover:bg-red-500/20 active:bg-red-500/30 rounded transition-colors flex items-center justify-center gap-1 text-red-400 hover:text-red-300"
                      title="Delete this chat"
                    >
                      <Trash2 size={14} />
                      <span className="hidden sm:inline">Delete</span>
                    </button>
                  </div>
                )}
              </div>
            ))}
            {chatSessions.length === 0 && (
              <div className="flex items-center justify-center h-full text-muted-foreground">
                <p className="text-center">No recent chats yet</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Chat Window */}
      {isOpen && !showRecent && (
        <div className="fixed bottom-24 right-4 lg:right-6 w-96 max-w-[calc(100vw-2rem)] h-125 card-glass rounded-xl shadow-2xl flex flex-col z-40 animate-in fade-in slide-in-from-bottom-5 duration-300 overflow-hidden">
          {/* Header */}
          <div className="flex items-center justify-between p-5 border-b border-white/10 bg-linear-to-r from-white/5 to-white/2">
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-accent animate-pulse"></div>
              <div>
                <h3 className="font-semibold text-foreground text-sm">PulseAI Assistant</h3>
                <p className="text-xs text-muted-foreground">Always here to help</p>
              </div>
            </div>
            <div className="flex items-center gap-1 shrink-0">
              <button
                onClick={() => setShowRecent(!showRecent)}
                className="p-2 hover:bg-white/10 rounded-lg transition-all duration-200"
                title="Recent chats"
              >
                <MessageCircle size={20} className="text-muted-foreground hover:text-accent" />
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="p-2 hover:bg-white/10 rounded-lg transition-all duration-200"
                title="Close chat"
              >
                <X size={20} className="text-muted-foreground hover:text-foreground" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 scrollbar-hide">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'
                  } animate-in fade-in slide-in-from-bottom-2 duration-300`}
              >
                <div
                  className={`max-w-[75%] px-4 py-3 rounded-xl transition-all ${message.sender === 'user'
                    ? 'bg-linear-to-r from-primary to-primary/80 text-white rounded-br-none shadow-lg hover:shadow-xl'
                    : 'bg-white/10 backdrop-blur-sm text-foreground rounded-bl-none border border-white/10 hover:bg-white/15'
                    }`}
                >
                  <p className="text-sm leading-relaxed wrap-break-word">{message.text}</p>
                  <span
                    className={`text-xs mt-2 block opacity-70 ${message.sender === 'user'
                      ? 'text-white'
                      : 'text-muted-foreground'
                      }`}
                  >
                    {message.timestamp.toLocaleTimeString('id-ID', {
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </span>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white/10 text-foreground px-4 py-2 rounded-lg rounded-bl-none">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 rounded-full bg-muted-foreground animate-bounce"></div>
                    <div className="w-2 h-2 rounded-full bg-muted-foreground animate-bounce delay-100"></div>
                    <div className="w-2 h-2 rounded-full bg-muted-foreground animate-bounce delay-200"></div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <form
            onSubmit={handleSendMessage}
            className="border-t border-white/10 p-4 flex gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Tulis pertanyaan..."
              className="flex-1 bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary/50 focus:bg-white/10 transition-all text-sm"
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              className="p-2 bg-primary hover:bg-primary/80 disabled:bg-primary/50 rounded-lg transition-colors text-white"
            >
              <Send size={18} />
            </button>
          </form>
        </div>
      )}

      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed bottom-4 right-4 lg:right-6 w-14 h-14 rounded-full bg-linear-to-br from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 shadow-lg hover:shadow-xl transition-all z-40 flex items-center justify-center text-white pulse-glow ${isOpen ? 'scale-0' : 'scale-100'
          }`}
      >
        <MessageCircle size={24} />
      </button>
    </>
  );
}
