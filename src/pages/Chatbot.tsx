import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Trash2, Copy, Check } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { Card } from '../components/ui/Form';
import { Button } from '../components/ui/Button';
import { LoadingSkeleton, EmptyState } from '../components/ui/Common';
import { useAppStore } from '../store/appStore';
import { getAIService } from '../services/aiService';
import { generateId, copyToClipboard } from '../utils/helpers';
import { ChatMessage, ChatSession } from '../types';

export const Chatbot: React.FC = () => {
  const apiKey = useAppStore((state) => state.apiKey);
  const addChatSession = useAppStore((state) => state.addChatSession);

  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [streamingText, setStreamingText] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, streamingText]);

  const handleSendMessage = async () => {
    if (!input.trim() || !apiKey) return;

    const userMessage: ChatMessage = {
      id: generateId(),
      role: 'user',
      content: input,
      timestamp: Date.now(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    try {
      const aiService = getAIService(apiKey);
      setStreamingText('');

      let fullResponse = '';
      for await (const char of aiService.streamContent(userMessage.content)) {
        fullResponse += char;
        setStreamingText(fullResponse);
      }

      const assistantMessage: ChatMessage = {
        id: generateId(),
        role: 'assistant',
        content: fullResponse,
        timestamp: Date.now(),
      };

      const updatedMessages = [...messages, userMessage, assistantMessage];
      setMessages(updatedMessages);
      setStreamingText('');

      const session: ChatSession = {
        id: generateId(),
        title: userMessage.content.substring(0, 50),
        messages: updatedMessages,
        createdAt: Date.now(),
        updatedAt: Date.now(),
      };

      addChatSession(session);
    } catch (error) {
      console.error('Error:', error);
      const errorMessage: ChatMessage = {
        id: generateId(),
        role: 'assistant',
        content: 'Sorry, there was an error processing your request.',
        timestamp: Date.now(),
      };
      setMessages((prev) => [...prev, errorMessage]);
      setStreamingText('');
    } finally {
      setLoading(false);
    }
  };

  const handleCopyMessage = async (id: string, content: string) => {
    if (await copyToClipboard(content)) {
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    }
  };

  const handleClearChat = () => {
    if (window.confirm('Clear all messages?')) {
      setMessages([]);
      setStreamingText('');
    }
  };

  if (!apiKey) {
    return (
      <div className="p-8 flex items-center justify-center h-full">
        <EmptyState
          icon="🔑"
          title="API Key Required"
          description="Please configure your Gemini API key in settings to use the chatbot."
        />
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full p-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">AI Chatbot</h1>
        {messages.length > 0 && (
          <Button
            variant="outline"
            size="sm"
            onClick={handleClearChat}
            className="text-red-400 border-red-400/50 hover:bg-red-500/10"
          >
            <Trash2 size={18} />
            Clear Chat
          </Button>
        )}
      </div>

      <div className="flex-1 overflow-y-auto mb-6 space-y-4">
        {messages.length === 0 && !streamingText ? (
          <EmptyState
            icon="💬"
            title="Start Chatting"
            description="Begin a conversation with AI. Ask anything!"
          />
        ) : (
          <>
            <AnimatePresence mode="popLayout">
              {messages.map((message) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-xs lg:max-w-md px-4 py-3 rounded-lg ${
                      message.role === 'user'
                        ? 'bg-accent text-white'
                        : 'glass-card'
                    }`}
                  >
                    <div className="flex items-start gap-2">
                      <div className="flex-1">
                        <ReactMarkdown className="text-sm prose prose-invert max-w-none">
                          {message.content}
                        </ReactMarkdown>
                      </div>
                      {message.role === 'assistant' && (
                        <button
                          onClick={() => handleCopyMessage(message.id, message.content)}
                          className="text-muted hover:text-white transition-colors mt-1 flex-shrink-0"
                        >
                          {copiedId === message.id ? (
                            <Check size={16} className="text-green-400" />
                          ) : (
                            <Copy size={16} />
                          )}
                        </button>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {streamingText && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex justify-start"
              >
                <div className="glass-card max-w-xs lg:max-w-md px-4 py-3 rounded-lg">
                  <ReactMarkdown className="text-sm prose prose-invert max-w-none">
                    {streamingText}
                  </ReactMarkdown>
                  <div className="flex gap-1 mt-2">
                    {[0, 1, 2].map((i) => (
                      <div
                        key={i}
                        className="w-2 h-2 bg-accent rounded-full animate-bounce"
                        style={{ animationDelay: `${i * 0.1}s` }}
                      />
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </>
        )}

        <div ref={messagesEndRef} />
      </div>

      <div className="flex gap-3">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
          placeholder="Type your message..."
          className="input-field flex-1"
          disabled={loading}
        />
        <Button
          onClick={handleSendMessage}
          disabled={loading || !input.trim()}
          isLoading={loading}
          variant="primary"
        >
          <Send size={20} />
        </Button>
      </div>
    </div>
  );
};
