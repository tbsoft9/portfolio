"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { marked } from "marked";

type Message = {
  id: string;
  role: "user" | "bot";
  content: string;
};

const GREETING: Message = {
  id: "greeting",
  role: "bot",
  content: "Xin chào! Tôi là **Kỹ sư AI**. Bạn cần hỗ trợ gì về định hướng dự án hay kiến trúc hệ thống?",
};

export default function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([GREETING]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const endOfMessagesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endOfMessagesRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping, isOpen]);

  const handleRefresh = () => {
    if (isRefreshing) return;
    setIsRefreshing(true);
    setMessages([]);
    setTimeout(() => {
      setMessages([GREETING]);
    }, 100);
    setTimeout(() => {
      setIsRefreshing(false);
    }, 500);
  };

  const handleSend = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!inputValue.trim() || isTyping) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: "user",
      content: inputValue.trim(),
    };

    const updatedMessages = [...messages, userMsg];
    setMessages(updatedMessages);
    setInputValue("");
    setIsTyping(true);

    try {
      // Chuẩn bị payload tương thích OpenAI SDK
      const apiMessages = updatedMessages.map((msg) => ({
        role: msg.role === "bot" ? "assistant" : "user",
        content: msg.content,
      }));

      // Gọi API nội bộ của Next.js
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ messages: apiMessages }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Có lỗi từ máy chủ");
      }

      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        role: "bot",
        content: data.content,
      };
      setMessages((prev) => [...prev, botResponse]);
    } catch (err) {
      console.error(err);
      const errorMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: "bot",
        content: "⚠️ *Giao tiếp với mô hình bị gián đoạn. Xin vui lòng thử lại sau!*",
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <>
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsOpen(true)}
            className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full liquid-gradient text-white shadow-2xl flex items-center justify-center border border-white/20 hover:shadow-[0_0_30px_rgba(62,144,255,0.4)] transition-all"
          >
            <span className="material-symbols-outlined text-2xl">chat</span>
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            className="fixed bottom-6 right-6 z-50 w-[350px] md:w-[400px] h-[550px] flex flex-col rounded-2xl glass-panel shadow-2xl border-outline-variant/30 overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-outline-variant/20 bg-surface/80 backdrop-blur-md">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse relative">
                  <div className="absolute inset-0 rounded-full bg-green-500 animate-ping opacity-50"></div>
                </div>
                <span className="font-bold text-white tracking-tight">AI Assistant</span>
              </div>
              <div className="flex items-center gap-1 text-on-surface-variant">
                <button
                  onClick={handleRefresh}
                  className="p-1.5 hover:bg-surface-container-highest rounded-md transition-colors flex items-center justify-center"
                  title="Refresh Conversation"
                >
                  <span
                    className={`material-symbols-outlined text-sm ${
                      isRefreshing ? "animate-spin" : ""
                    }`}
                  >
                    refresh
                  </span>
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1.5 hover:bg-surface-container-highest rounded-md transition-colors flex items-center justify-center"
                  title="Close"
                >
                  <span className="material-symbols-outlined text-sm">close</span>
                </button>
              </div>
            </div>

            {/* Chat Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-background/40 scroll-smooth">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${
                    msg.role === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-[0.9rem] ${
                      msg.role === "user"
                        ? "bg-primary-container text-on-primary-container rounded-br-sm"
                        : "bg-surface-container-high border border-outline-variant/20 text-on-surface rounded-bl-sm"
                    }`}
                  >
                    {msg.role === "user" ? (
                      msg.content
                    ) : (
                      <div
                        className="chat-markdown"
                        dangerouslySetInnerHTML={{
                          __html: marked.parse(msg.content) as string,
                        }}
                      />
                    )}
                  </div>
                </div>
              ))}

              {/* Typing Indicator */}
              {isTyping && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex justify-start"
                >
                  <div className="max-w-[85%] rounded-2xl px-4 py-3 text-[0.9rem] bg-surface-container-high border border-outline-variant/20 text-on-surface-variant rounded-bl-sm flex flex-col gap-1">
                    <span className="text-xs font-semibold uppercase tracking-wider opacity-60">Đang nhập...</span>
                    <div className="flex gap-1 items-center mt-1">
                      <motion.div
                        animate={{ y: [0, -5, 0] }}
                        transition={{ repeat: Infinity, duration: 0.6, delay: 0 }}
                        className="w-1.5 h-1.5 bg-primary rounded-full"
                      />
                      <motion.div
                        animate={{ y: [0, -5, 0] }}
                        transition={{ repeat: Infinity, duration: 0.6, delay: 0.2 }}
                        className="w-1.5 h-1.5 bg-primary rounded-full"
                      />
                      <motion.div
                        animate={{ y: [0, -5, 0] }}
                        transition={{ repeat: Infinity, duration: 0.6, delay: 0.4 }}
                        className="w-1.5 h-1.5 bg-primary rounded-full"
                      />
                    </div>
                  </div>
                </motion.div>
              )}
              <div ref={endOfMessagesRef} className="h-2" />
            </div>

            {/* Input Area */}
            <div className="p-3 border-t border-outline-variant/20 bg-surface/80 backdrop-blur-md">
              <form
                onSubmit={handleSend}
                className="flex items-center gap-2 bg-surface-container rounded-xl p-1.5 border border-outline-variant/30 focus-within:border-primary/50 transition-colors"
              >
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Gửi tin nhắn cho AI..."
                  className="flex-1 bg-transparent px-3 py-1.5 outline-none text-sm text-white placeholder:text-on-surface-variant/60"
                  disabled={isTyping}
                />
                <button
                  type="submit"
                  disabled={!inputValue.trim() || isTyping}
                  className="p-1.5 rounded-lg bg-primary/10 text-primary hover:bg-primary hover:text-on-primary disabled:opacity-50 disabled:hover:bg-primary/10 disabled:hover:text-primary transition-all flex items-center justify-center shrink-0"
                >
                  <span className="material-symbols-outlined text-lg">send</span>
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
