'use client';

import { useState, useRef, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { Send, Bot, User, Loader2 } from 'lucide-react';

interface Message {
  id: number;
  text: string;
  sender: 'ai' | 'user';
  timestamp: string;
}

export default function ChatPage() {
  const { user } = useAuth();
  const [messages, setMessages] = useState<Message[]>([]);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    setMessages([
      { 
        id: 1, 
        text: `Hello ${user?.name || 'Farmer'}! I'm your Farmer's Assistant. How can I help you with your ${user?.cropType || 'crops'} today?`, 
        sender: 'ai', 
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) 
      }
    ]);
  }, [user]);

  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg: Message = {
      id: Date.now(),
      text: input,
      sender: 'user',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: input })
      });
      const data = await response.json();

      const aiMsg: Message = {
        id: Date.now() + 1,
        text: data.reply,
        sender: 'ai',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, aiMsg]);
    } catch (error) {
      console.error('Chat failed', error);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="flex flex-col glass" style={{ height: 'calc(100vh - 180px)', borderRadius: '24px', overflow: 'hidden' }}>
      {/* Chat Header */}
      <div style={{ padding: '1.2rem 2rem', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: '1rem', background: 'white' }}>
        <div style={{ background: 'var(--primary)', color: 'white', padding: '0.6rem', borderRadius: '12px' }}>
          <Bot size={24} />
        </div>
        <div>
          <h3 style={{ margin: 0, fontSize: '1.1rem' }}>Farmer's Assistant</h3>
          <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--success)', fontWeight: '600' }}>• Online & Ready to help</p>
        </div>
      </div>

      {/* Messages Area */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1.5rem', background: 'rgba(255,255,255,0.4)' }}>
        {messages.map((msg) => (
          <div key={msg.id} style={{ 
            display: 'flex', 
            justifyContent: msg.sender === 'user' ? 'flex-end' : 'flex-start',
            gap: '0.8rem'
          }}>
            {msg.sender === 'ai' && (
              <div style={{ background: 'white', color: 'var(--primary)', height: '36px', width: '36px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border)', flexShrink: 0 }}>
                <Bot size={20} style={{ margin: 'auto' }} />
              </div>
            )}
            <div style={{ maxWidth: '70%' }}>
              <div style={{ 
                padding: '1rem 1.2rem', 
                borderRadius: msg.sender === 'user' ? '20px 20px 4px 20px' : '20px 20px 20px 4px',
                background: msg.sender === 'user' ? 'var(--primary)' : 'white',
                color: msg.sender === 'user' ? 'white' : 'var(--text-main)',
                boxShadow: 'var(--shadow-sm)',
                fontSize: '0.95rem'
              }}>
                {msg.text}
              </div>
              <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '0.3rem', textAlign: msg.sender === 'user' ? 'right' : 'left' }}>
                {msg.timestamp}
              </p>
            </div>
            {msg.sender === 'user' && (
              <div style={{ background: 'var(--accent)', color: 'var(--primary)', height: '36px', width: '36px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: 'var(--shadow-sm)', flexShrink: 0 }}>
                <User size={20} style={{ margin: 'auto' }} />
              </div>
            )}
          </div>
        ))}
        {isTyping && (
          <div style={{ display: 'flex', gap: '0.8rem' }}>
            <div style={{ background: 'white', color: 'var(--primary)', height: '36px', width: '36px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border)' }}>
              <Bot size={20} style={{ margin: 'auto' }} />
            </div>
            <div style={{ padding: '1rem 1.2rem', borderRadius: '20px 20px 20px 4px', background: 'white', color: 'var(--text-muted)', display: 'flex', gap: '4px' }}>
              <Loader2 size={16} className="animate-spin" />
              <span style={{ fontSize: '0.85rem' }}>Assistant is thinking...</span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <form onSubmit={handleSend} style={{ padding: '1.5rem 2rem', background: 'white', borderTop: '1px solid var(--border)', display: 'flex', gap: '1rem' }}>
        <input 
          type="text" 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about crop diseases, irrigation, or farming tips..."
          style={{ 
            flex: 1, 
            padding: '1rem 1.5rem', 
            borderRadius: '12px', 
            border: '1px solid var(--border)',
            background: '#f8f9f5',
            fontSize: '0.95rem',
            outline: 'none'
          }}
        />
        <button 
          type="submit"
          disabled={!input.trim() || isTyping}
          style={{ 
            background: 'var(--primary)', 
            color: 'white', 
            width: '50px', 
            height: '50px', 
            borderRadius: '12px', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center',
            opacity: input.trim() ? 1 : 0.6
          }}
        >
          <Send size={20} />
        </button>
      </form>
    </div>
  );
}
