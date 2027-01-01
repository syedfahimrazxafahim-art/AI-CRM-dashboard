
import { useState } from "react";
import {
  Bot,
  Send,
  User,
  Sparkles,
  Trash2,
} from "lucide-react";

function AIAssistant() {
  const [input, setInput] = useState("");

  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "Hello! I'm Nexus AI Assistant. How can I help you with your CRM today?",
    },
  ]);

  const suggestions = [
    "How many customers do I have?",
    "How can I manage support tickets?",
    "Give me a business performance summary",
  ];

  const getResponse = (message) => {
    const text = message.toLowerCase();

    if (text.includes("customer")) {
      return "You can manage your customers from the Customers section. There you can add, edit, delete and search customer records.";
    }

    if (text.includes("ticket")) {
      return "You can manage support tickets from the Tickets section. You can create new tickets, update existing ones and delete completed tickets.";
    }

    if (
      text.includes("performance") ||
      text.includes("revenue") ||
      text.includes("business")
    ) {
      return "Your dashboard provides an overview of revenue, customer growth, active tickets and AI resolutions. Visit Analytics for more performance charts.";
    }

    return "Thanks for your message! I'm currently running in demo mode. Once connected to an AI model, I'll be able to answer your questions using real AI.";
  };

  const sendMessage = (message = input) => {
    const trimmedMessage = message.trim();

    if (!trimmedMessage) return;

    const userMessage = {
      role: "user",
      text: trimmedMessage,
    };

    const assistantMessage = {
      role: "assistant",
      text: getResponse(trimmedMessage),
    };

    setMessages((prev) => [
      ...prev,
      userMessage,
      assistantMessage,
    ]);

    setInput("");
  };

  const clearChat = () => {
    setMessages([
      {
        role: "assistant",
        text: "Hello! I'm Nexus AI Assistant. How can I help you with your CRM today?",
      },
    ]);
  };

  return (
    <div className="mt-8">

      {/* HEADER */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-white">
            AI Assistant
          </h2>
          <p className="text-gray-400 text-sm mt-1">
            Your intelligent CRM assistant
          </p>
        </div>

        <button
          onClick={clearChat}
          className="flex items-center gap-2 px-4 py-2 rounded-xl border border-white/10 text-gray-300 hover:bg-white/10 transition"
        >
          <Trash2 size={16} />
          Clear Chat
        </button>
      </div>

      {/* CHAT CONTAINER */}
      <div className="bg-[#151E30] border border-white/10 rounded-2xl overflow-hidden">

        {/* CHAT TOP BAR */}
        <div className="flex items-center gap-3 p-5 border-b border-white/10">
          <div className="p-3 bg-purple-500/20 rounded-xl">
            <Bot size={24} className="text-purple-400" />
          </div>

          <div>
            <h3 className="text-white font-semibold">
              Nexus AI
            </h3>
            <p className="text-emerald-400 text-xs">
              Demo mode
            </p>
          </div>
        </div>

        {/* MESSAGES */}
        <div className="h-105 overflow-y-auto p-6 space-y-6">

          {messages.map((message, index) => (
            <div
              key={index}
              className={`flex gap-3 ${
                message.role === "user"
                  ? "justify-end"
                  : "justify-start"
              }`}
            >

              {message.role === "assistant" && (
                <div className="w-9 h-9 shrink-0 rounded-xl bg-purple-500/20 flex items-center justify-center">
                  <Bot size={19} className="text-purple-400" />
                </div>
              )}

              <div
                className={`max-w-[75%] rounded-2xl p-4 ${
                  message.role === "user"
                    ? "bg-purple-600 text-white"
                    : "bg-[#0B1120] border border-white/10 text-gray-300"
                }`}
              >
                <p className="text-sm leading-6">
                  {message.text}
                </p>
              </div>

              {message.role === "user" && (
                <div className="w-9 h-9 shrink-0 rounded-xl bg-cyan-500/20 flex items-center justify-center">
                  <User size={19} className="text-cyan-400" />
                </div>
              )}

            </div>
          ))}

        </div>

        {/* SUGGESTIONS */}
        <div className="px-6 pb-4">
          <p className="text-gray-500 text-xs mb-3">
            TRY ASKING
          </p>

          <div className="flex flex-wrap gap-2">
            {suggestions.map((suggestion) => (
              <button
                key={suggestion}
                onClick={() => sendMessage(suggestion)}
                className="text-xs text-gray-300 border border-white/10 rounded-full px-3 py-2 hover:border-purple-400 hover:text-purple-300 transition"
              >
                {suggestion}
              </button>
            ))}
          </div>
        </div>

        {/* INPUT */}
        <div className="p-5 border-t border-white/10">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage();
            }}
            className="flex items-center gap-3 bg-[#0B1120] border border-white/10 rounded-xl p-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask Nexus AI anything..."
              className="flex-1 bg-transparent outline-none text-white px-3 py-2 text-sm"
            />

            <button
              type="submit"
              disabled={!input.trim()}
              className="bg-purple-600 hover:bg-purple-500 disabled:opacity-40 disabled:cursor-not-allowed text-white p-3 rounded-lg transition"
            >
              <Send size={18} />
            </button>
          </form>
        </div>

      </div>

      <p className="text-gray-500 text-xs text-center mt-4">
        <Sparkles size={13} className="inline mr-1" />
        Nexus AI is currently using demo responses.
      </p>

    </div>
  );
}

export default AIAssistant;
