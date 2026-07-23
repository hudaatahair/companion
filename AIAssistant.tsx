import React, { useState, useRef, useEffect } from 'react';
import { User, ChatMessage } from '../types';
import { MessageSquare, Send, Sparkles, ShieldAlert, Bot, User as UserIcon, RefreshCw } from 'lucide-react';

interface AIAssistantProps {
  user: User;
}

export const AIAssistant: React.FC<AIAssistantProps> = ({ user }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'model',
      content: `Hello ${user.name}! I am your Stroke Recovery Companion AI. I am here to provide gentle educational guidance on daily habits, exercises, and medication reminders. How can I help you today?\n\nThis information is educational and is not a substitute for professional medical advice.`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const presetPrompts = [
    "I forgot my exercise today.",
    "My arm feels stiff.",
    "How can I remember my medicine?",
    "What are some healthy hydration tips?"
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  const handleSendMessage = async (textToSend?: string) => {
    const query = textToSend || input;
    if (!query.trim() || loading) return;

    const userMsg: ChatMessage = {
      id: 'msg_' + Date.now(),
      role: 'user',
      content: query.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    const updatedMessages = [...messages, userMsg];
    setMessages(updatedMessages);
    setInput('');
    setLoading(true);

    try {
      // Call backend api
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: updatedMessages.map(m => ({ role: m.role, content: m.content }))
        })
      });

      const text = await response.text();
      let data: any;
      try {
        data = JSON.parse(text);
      } catch {
        throw new Error(text || 'Server error occurred.');
      }

      if (!response.ok) {
        throw new Error(data.error || 'Failed to communicate with AI assistant.');
      }

      const modelMsg: ChatMessage = {
        id: 'msg_' + (Date.now() + 1),
        role: 'model',
        content: data.reply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, modelMsg]);
    } catch (err: any) {
      const errorMsg: ChatMessage = {
        id: 'msg_' + (Date.now() + 1),
        role: 'model',
        content: `I'm sorry, I couldn't reach the AI service right now. Please check your Gemini API key configuration in settings.\n\nThis information is educational and is not a substitute for professional medical advice.`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col h-[calc(100vh-5rem)]">
      {/* Header */}
      <div className="bg-white rounded-3xl p-6 border border-sky-100 shadow-sm mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-amber-100 flex items-center justify-center text-amber-700 shadow-inner">
            <Sparkles className="w-7 h-7" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold text-slate-900">AI Recovery Assistant</h1>
            <p className="text-slate-500 text-sm">Educational guidance for stroke survivors and caregivers</p>
          </div>
        </div>

        <div className="flex items-center gap-2 bg-amber-50 border border-amber-200 px-4 py-2 rounded-2xl text-amber-800 text-xs font-semibold">
          <ShieldAlert className="w-4 h-4 text-amber-600 flex-shrink-0" />
          <span>Educational only • Never replaces a doctor</span>
        </div>
      </div>

      {/* Preset Prompts */}
      <div className="mb-6">
        <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-3">Suggested Questions</span>
        <div className="flex flex-wrap gap-2">
          {presetPrompts.map((prompt, idx) => (
            <button
              key={idx}
              onClick={() => handleSendMessage(prompt)}
              className="px-4 py-2.5 rounded-2xl bg-white border border-sky-100 hover:border-sky-300 text-slate-700 hover:text-sky-700 font-medium text-sm shadow-xs transition-all text-left"
            >
              "{prompt}"
            </button>
          ))}
        </div>
      </div>

      {/* Chat Messages Container */}
      <div className="flex-1 bg-white rounded-3xl border border-sky-100 shadow-sm p-6 overflow-y-auto space-y-6 mb-6">
        {messages.map((msg) => {
          const isUser = msg.role === 'user';
          return (
            <div
              key={msg.id}
              className={`flex items-start gap-3 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}
            >
              <div
                className={`w-10 h-10 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-sm ${
                  isUser ? 'bg-sky-600 text-white' : 'bg-amber-100 text-amber-700'
                }`}
              >
                {isUser ? <UserIcon className="w-5 h-5" /> : <Bot className="w-5 h-5" />}
              </div>

              <div
                className={`max-w-[80%] rounded-3xl px-6 py-4 shadow-sm text-base leading-relaxed ${
                  isUser
                    ? 'bg-sky-600 text-white rounded-tr-xs'
                    : 'bg-slate-50 border border-slate-200 text-slate-800 rounded-tl-xs'
                }`}
              >
                <div className="whitespace-pre-wrap">{msg.content}</div>
                <span className={`block text-xs mt-2 ${isUser ? 'text-sky-200 text-right' : 'text-slate-400'}`}>
                  {msg.timestamp}
                </span>
              </div>
            </div>
          );
        })}

        {loading && (
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center">
              <Bot className="w-5 h-5" />
            </div>
            <div className="bg-slate-50 border border-slate-200 rounded-3xl rounded-tl-xs px-6 py-4 shadow-sm flex items-center gap-3">
              <RefreshCw className="w-5 h-5 text-amber-600 animate-spin" />
              <span className="text-slate-600 text-base font-medium">Assistant is thinking...</span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Box */}
      <div className="bg-white rounded-3xl border border-sky-100 shadow-sm p-3 flex items-center gap-3">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
          placeholder="Ask a question about recovery, exercises, or habits..."
          className="flex-1 px-4 py-3 rounded-2xl border border-transparent focus:border-sky-300 focus:outline-none text-base text-slate-800 placeholder:text-slate-400"
        />
        <button
          onClick={() => handleSendMessage()}
          disabled={loading || !input.trim()}
          className="px-6 py-3.5 rounded-2xl bg-sky-600 hover:bg-sky-700 disabled:opacity-50 text-white font-bold shadow-md shadow-sky-200 transition-all flex items-center gap-2"
        >
          <span>Send</span>
          <Send className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
