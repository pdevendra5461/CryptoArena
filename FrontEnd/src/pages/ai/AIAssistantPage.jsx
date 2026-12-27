import React, { useState, useRef, useEffect } from 'react';
import { Bot, Loader2, Send, Sparkles, User, Trash2, Plus, HelpCircle, } from "lucide-react";
import { ShieldAlert, Crown } from "lucide-react";
import { aiApi } from '../../api/ai';
import { useAuth } from '../../contexts/AuthContext';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import ReactMarkdown from "react-markdown";
import { NavLink } from "react-router-dom";

const CHATBOT_SUGGESTIONS = [
  "What is the Fear & Greed Index?",
  "How does risk-free paper trading work?",
  "Explain Market Capitalization vs FDV",
  "How to set up custom price alerts?",
  "Explain Bitcoin Halving and block rewards",
];

const defaultMessages = [
  {
    id: "msg-init",
    sender: "ai",
    text: "Hello! I am **CryptoArena AI Chat Assistant**. I am here to help answer your cryptocurrency market questions, explain trading terminology, or guide you through platform features.",
    timestamp: new Date().toISOString(),
  },
];


export const AIAssistantPage = () => {
  const { user } = useAuth();
  const [messages, setMessages] = useState(() => {
    const savedChat = localStorage.getItem("cryptoarena_ai_chat");

    return savedChat ? JSON.parse(savedChat) : defaultMessages;
  });

  const [inputPrompt, setInputPrompt] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  useEffect(() => {
    localStorage.setItem(
      "cryptoarena_ai_chat",
      JSON.stringify(messages)
    );
  }, [messages]);
  const handleSend = async (promptToSend) => {
    const query = promptToSend || inputPrompt;

    if (!query.trim() || isLoading) return;

    const userMsg = {
      id: `msg-${Date.now()}`,
      sender: "user",
      text: query,
      timestamp: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, userMsg]);

    if (!promptToSend) {
      setInputPrompt("");
    }

    setIsLoading(true);

    try {
      const response = await aiApi.askAI(query);

      const aiMsg = {
        id: `msg-ai-${Date.now()}`,
        sender: "ai",
        text: response.reply,
        timestamp: response.timestamp || new Date().toISOString(),
      };

      setMessages((prev) => [...prev, aiMsg]);
    } catch (err) {
      if (err.response?.status === 403) {
        setMessages((prev) => [
          ...prev,
          {
            id: `msg-limit-${Date.now()}`,
            sender: "ai",
            type: "limit",
            timestamp: new Date().toISOString(),
          },
        ]);
      } else {
        setMessages((prev) => [
          ...prev,
          {
            id: `msg-error-${Date.now()}`,
            sender: "ai",
            text: "Unable to contact AI service. Please try again later.",
            timestamp: new Date().toISOString(),
          },
        ]);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleClear = () => {
    localStorage.removeItem("cryptoarena_ai_chat");

    setMessages([
      {
        id: "msg-init",
        sender: "ai",
        text: "Conversation cleared. How can I help answer your cryptocurrency or platform questions today?",
        timestamp: new Date().toISOString(),
      },
    ]);
  };

  return (
    <div className="h-[calc(100vh-8rem)] flex flex-col lg:flex-row gap-6">
      {/* Sidebar: Suggested Prompts & Instructions */}
      <Card className="lg:w-80 p-4 flex flex-col justify-between shrink-0">
        <div className="space-y-4">
          <Button variant="primary" size="sm" className="w-full justify-start" icon={Plus} onClick={handleClear}>
            New Chat Session
          </Button>

          <div>
            <p className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">
              Sample Questions
            </p>
            <div className="space-y-2">
              {CHATBOT_SUGGESTIONS.map((prompt, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSend(prompt)}
                  className="w-full text-left p-2.5 rounded-xl bg-slate-100/80 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 text-xs text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-slate-100 hover:border-emerald-500/50 transition flex items-start gap-2"
                >
                  <HelpCircle className="w-3.5 h-3.5 text-emerald-500 dark:text-emerald-400 shrink-0 mt-0.5" />
                  <span className="line-clamp-2">{prompt}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <Button variant="ghost" size="sm" className="w-full justify-start text-rose-500 dark:text-rose-400" icon={Trash2} onClick={handleClear}>
          Clear Chat History
        </Button>
      </Card>

      {/* Main Chat Window */}
      <Card className="flex-1 flex flex-col p-0 overflow-hidden border-slate-200/80 dark:border-slate-800/80">
        {/* Chat Header */}
        <div className="p-4 border-b border-slate-200 dark:border-slate-800 bg-white/60 dark:bg-[#0B1220]/60 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
              <Bot className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                AI Chat Assistant
                <span className="text-[10px] font-extrabold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30">
                  HELPER BOT
                </span>
              </h3>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">Ask cryptocurrency questions & platform guidance</p>
            </div>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 p-4 md:p-6 overflow-y-auto space-y-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex items-start gap-3 ${msg.sender === 'user' ? 'flex-row-reverse' : ''}`}
            >
              {msg.sender === 'user' ? (
                <img
                  src={
                    user?.profileImage ||
                    `https://ui-avatars.com/api/?name=${encodeURIComponent(user?.userName || "User")}`
                  }
                  alt={user?.userName}
                  className="w-8 h-8 min-w-8 min-h-8 rounded-full object-cover object-center border border-emerald-500/40 shrink-0"
                />
              ) : (
                <div className="w-8 h-8 rounded-xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-600 dark:text-emerald-400 shrink-0">
                  <Bot className="w-4 h-4" />
                </div>
              )}

              {msg.type === "limit" ? (
                <div className="max-w-lg rounded-2xl border border-amber-500/20 bg-amber-500/10 p-4">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center shrink-0">
                      <ShieldAlert className="w-5 h-5 text-amber-500" />
                    </div>

                    <div className="flex-1">
                      <h4 className="text-sm font-bold text-amber-500">
                        Daily AI Chat Limit Reached
                      </h4>

                      <p className="mt-2 text-xs leading-6 text-slate-700 dark:text-slate-300">
                        You have reached today's AI chat limit.
                        <br />
                        Upgrade to the <strong>Premium Plan</strong> for unlimited AI
                        conversations and premium AI features.
                      </p>

                      <NavLink to="/pricing">
                        <Button
                          variant="primary"
                          size="sm"
                          className="mt-4"
                          icon={Crown}
                        >
                          Upgrade to Premium
                        </Button>
                      </NavLink>
                    </div>
                  </div>
                </div>
              ) : (
                <div
                  className={`max-w-2xl p-4 rounded-2xl text-xs leading-relaxed ${msg.sender === "user"
                    ? "bg-emerald-500 text-slate-950 font-semibold shadow-glow-emerald rounded-tr-none"
                    : "bg-slate-100 dark:bg-[#111827] border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-200 rounded-tl-none whitespace-pre-wrap"
                    }`}
                >
                  <ReactMarkdown>{msg.text}</ReactMarkdown>
                </div>
              )}
            </div>
          ))}

          {isLoading && (
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-600 dark:text-emerald-400 shrink-0">
                <Loader2 className="w-4 h-4 animate-spin" />
              </div>
              <div className="p-3 rounded-2xl bg-slate-100 dark:bg-[#111827] border border-slate-200 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-400 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500 dark:bg-emerald-400 animate-pulse" />
                AI Assistant is typing response...
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input Bar */}
        <div className="p-4 border-t border-slate-200 dark:border-slate-800 bg-white/60 dark:bg-[#0B1220]/60">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="flex items-center gap-3"
          >
            <input
              type="text"
              value={inputPrompt}
              onChange={(e) => setInputPrompt(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSend();
                }
              }}
              placeholder="Ask AI Chatbot any crypto concept or platform question..."
              className="flex-1 bg-slate-50 dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 text-xs text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-emerald-500"
            />
            <Button type="submit" variant="primary" size="md" isLoading={isLoading} icon={Send}>
              Send Question
            </Button>
          </form>
        </div>
      </Card>
    </div>
  );
};
