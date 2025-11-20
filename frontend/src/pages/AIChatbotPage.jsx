import { useState, useEffect } from 'react';
import axios from 'axios';
import authStore from '../store/authStore';

export default function AIChatbotPage() {
  const [conversations, setConversations] = useState([]);
  const [currentConversation, setCurrentConversation] = useState(null);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [sending, setSending] = useState(false);
  const { token } = authStore();

  useEffect(() => {
    const fetchConversations = async () => {
      try {
        setLoading(true);
        const response = await axios.get(
          `${import.meta.env.VITE_API_URL}/api/ai/history`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        setConversations(response.data.conversations || []);
      } catch (error) {
        console.error('Failed to fetch conversations:', error);
      } finally {
        setLoading(false);
      }
    };

    if (token) fetchConversations();
  }, [token]);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    setSending(true);
    try {
      const response = await axios.post(
        `${import.meta.env.VITE_API_URL}/api/ai/ask`,
        { 
          question: input,
          conversationId: currentConversation 
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      const newMessage = {
        role: 'user',
        content: input,
        timestamp: new Date()
      };
      const aiResponse = {
        role: 'assistant',
        content: response.data.answer,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, newMessage, aiResponse]);
      setInput('');
      setCurrentConversation(response.data.conversationId);

      // Add to conversations if new
      if (!conversations.find(c => c._id === response.data.conversationId)) {
        setConversations(prev => [{
          _id: response.data.conversationId,
          title: input.substring(0, 50) + '...',
          updatedAt: new Date()
        }, ...prev]);
      }
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to get response');
    } finally {
      setSending(false);
    }
  };

  const handleSelectConversation = async (conversation) => {
    setCurrentConversation(conversation._id);
    setMessages(conversation.messages || []);
  };

  const handleNewChat = () => {
    setCurrentConversation(null);
    setMessages([]);
    setInput('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-medical-background to-white py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-medical-textPrimary mb-2">Medical AI Assistant</h1>
        <p className="text-gray-600 mb-8">Ask medical questions and get instant answers from our AI</p>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 min-h-screen">
          {/* Conversations Sidebar */}
          <div className="lg:col-span-1">
            <div className="glass rounded-3xl h-fit sticky top-4">
              <div className="p-6 border-b border-gray-200">
                <button
                  onClick={handleNewChat}
                  className="w-full gradient-medical text-white font-semibold py-3 px-4 rounded-2xl hover:shadow-lg transition-all duration-300"
                >
                  + New Chat
                </button>
              </div>

              <div className="p-4 max-h-96 overflow-y-auto">
                <h3 className="text-sm font-semibold text-gray-600 mb-3 px-2">Recent Conversations</h3>
                <div className="space-y-2">
                  {conversations.map(conv => (
                    <button
                      key={conv._id}
                      onClick={() => handleSelectConversation(conv)}
                      className={`w-full text-left p-3 rounded-xl transition-all duration-300 truncate ${
                        currentConversation === conv._id
                          ? 'gradient-medical text-white'
                          : 'hover:bg-gray-100 text-gray-700'
                      }`}
                      title={conv.title}
                    >
                      {conv.title}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Chat Area */}
          <div className="lg:col-span-3">
            <div className="glass rounded-3xl h-screen flex flex-col">
              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                {messages.length === 0 ? (
                  <div className="flex items-center justify-center h-full">
                    <div className="text-center">
                      <div className="text-6xl mb-4">🏥</div>
                      <h2 className="text-2xl font-bold text-medical-textPrimary mb-2">
                        Welcome to Medical AI
                      </h2>
                      <p className="text-gray-600 max-w-md">
                        Ask me anything about medical topics, diseases, treatments, anatomy, and more!
                      </p>
                    </div>
                  </div>
                ) : (
                  messages.map((msg, idx) => (
                    <div
                      key={idx}
                      className={`flex gap-4 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-md px-4 py-3 rounded-2xl ${
                          msg.role === 'user'
                            ? 'gradient-medical text-white'
                            : 'glass bg-gray-50 text-gray-700 border border-gray-200'
                        }`}
                      >
                        <p className="leading-relaxed">{msg.content}</p>
                        <span className="text-xs opacity-70 mt-2 block">
                          {new Date(msg.timestamp).toLocaleTimeString()}
                        </span>
                      </div>
                    </div>
                  ))
                )}
                {sending && (
                  <div className="flex gap-4 justify-start">
                    <div className="glass bg-gray-50 px-4 py-3 rounded-2xl">
                      <div className="flex gap-2">
                        <div className="w-2 h-2 bg-medical-primary rounded-full animate-pulse"></div>
                        <div className="w-2 h-2 bg-medical-primary rounded-full animate-pulse delay-100"></div>
                        <div className="w-2 h-2 bg-medical-primary rounded-full animate-pulse delay-200"></div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Input */}
              <div className="p-6 border-t border-gray-200">
                <form onSubmit={handleSendMessage} className="flex gap-3">
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask a medical question..."
                    className="flex-1 glass rounded-2xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-medical-primary"
                    disabled={sending}
                  />
                  <button
                    type="submit"
                    disabled={sending || !input.trim()}
                    className="gradient-medical text-white px-6 py-3 rounded-2xl font-semibold hover:shadow-lg transition-all duration-300 disabled:opacity-50"
                  >
                    {sending ? '...' : 'Send'}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
