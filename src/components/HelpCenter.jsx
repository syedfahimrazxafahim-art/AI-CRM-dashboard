
import { useState } from "react";

import {
  Search,
  BookOpen,
  Users,
  Ticket,
  Bot,
  Settings,
  ChevronDown,
  MessageCircle,
  Mail,
  LifeBuoy,
} from "lucide-react";

function HelpCenter() {
  const [search, setSearch] = useState("");
  const [openFAQ, setOpenFAQ] = useState(null);

  const articles = [
    {
      title: "Getting Started",
      description: "Learn the basics of your Nexus AI CRM dashboard.",
      icon: BookOpen,
      color: "text-purple-400",
      bg: "bg-purple-500/20",
      category: "Basics",
    },
    {
      title: "Customer Management",
      description: "Learn how to add, edit, search and delete customers.",
      icon: Users,
      color: "text-cyan-400",
      bg: "bg-cyan-500/20",
      category: "Customers",
    },
    {
      title: "Support Tickets",
      description: "Manage customer support tickets efficiently.",
      icon: Ticket,
      color: "text-emerald-400",
      bg: "bg-emerald-500/20",
      category: "Tickets",
    },
    {
      title: "AI Assistant",
      description: "Discover how to use your CRM AI assistant.",
      icon: Bot,
      color: "text-pink-400",
      bg: "bg-pink-500/20",
      category: "AI",
    },
    {
      title: "Settings & Workspace",
      description: "Understand your workspace and account settings.",
      icon: Settings,
      color: "text-orange-400",
      bg: "bg-orange-500/20",
      category: "Settings",
    },
  ];

  const faqs = [
    {
      question: "How can I add a new customer?",
      answer:
        "Open the Customers section from the sidebar and click the Add Client button. Enter the customer details and save the form.",
    },
    {
      question: "Can I edit or delete customer information?",
      answer:
        "Yes. Open the Customers section, find the customer and use the Edit or Delete action.",
    },
    {
      question: "How do I create a support ticket?",
      answer:
        "Open the Tickets section and select Add Ticket. Fill in the ticket details and save it.",
    },
    {
      question: "Does the AI Assistant use real AI?",
      answer:
        "The current version uses demo responses. It needs an AI model connection, such as Ollama or an AI API, for real AI-generated answers.",
    },
    {
      question: "Will my data remain after refreshing the page?",
      answer:
        "Customer and ticket records are stored in your browser's LocalStorage, so they normally remain after refreshing the same browser.",
    },
  ];

  const filteredArticles = articles.filter((article) =>
    `${article.title} ${article.description} ${article.category}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const filteredFAQs = faqs.filter((faq) =>
    `${faq.question} ${faq.answer}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="mt-8 space-y-8">

      {/* HEADER */}
      <div>
        <h2 className="text-2xl font-bold text-white">
          Help Center
        </h2>
        <p className="text-gray-400 mt-2">
          Find answers and learn how to use Nexus AI CRM.
        </p>
      </div>

      {/* SEARCH */}
      <div className="bg-linear-to-r from-purple-600/20 to-cyan-500/10 border border-white/10 rounded-2xl p-8">
        <div className="text-center mb-6">
          <LifeBuoy
            size={38}
            className="text-purple-400 mx-auto mb-3"
          />

          <h3 className="text-2xl font-bold text-white">
            How can we help you?
          </h3>

          <p className="text-gray-400 text-sm mt-2">
            Search our guides and frequently asked questions.
          </p>
        </div>

        <div className="max-w-2xl mx-auto flex items-center gap-3 bg-[#0B1120] border border-white/10 rounded-xl px-4">
          <Search size={20} className="text-gray-400" />

          <input
            type="text"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setOpenFAQ(null);
            }}
            placeholder="Search for help..."
            className="w-full bg-transparent py-4 outline-none text-white text-sm"
          />
        </div>
      </div>

      {/* HELP ARTICLES */}
      <section>
        <div className="flex items-center justify-between mb-5">
          <h3 className="text-xl font-bold text-white">
            Help Categories
          </h3>

          <span className="text-gray-500 text-sm">
            {filteredArticles.length} articles
          </span>
        </div>

        {filteredArticles.length === 0 ? (
          <p className="text-gray-400 bg-[#151E30] rounded-xl p-5">
            No matching help articles found.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
            {filteredArticles.map((article) => {
              const Icon = article.icon;

              return (
                <div
                  key={article.title}
                  className="bg-[#151E30] border border-white/10 rounded-2xl p-6 hover:border-purple-400/40 transition"
                >
                  <div className={`w-12 h-12 ${article.bg} rounded-xl flex items-center justify-center`}>
                    <Icon size={23} className={article.color} />
                  </div>

                  <h4 className="text-white font-semibold mt-5">
                    {article.title}
                  </h4>

                  <p className="text-gray-400 text-sm mt-2 leading-6">
                    {article.description}
                  </p>

                  <p className="text-purple-400 text-xs mt-4">
                    {article.category}
                  </p>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* FAQ */}
      <section>
        <h3 className="text-xl font-bold text-white mb-5">
          Frequently Asked Questions
        </h3>

        <div className="space-y-3">
          {filteredFAQs.map((faq, index) => (
            <div
              key={faq.question}
              className="bg-[#151E30] border border-white/10 rounded-xl overflow-hidden"
            >
              <button
                onClick={() =>
                  setOpenFAQ(openFAQ === index ? null : index)
                }
                className="w-full flex items-center justify-between gap-4 p-5 text-left"
              >
                <span className="text-white text-sm font-medium">
                  {faq.question}
                </span>

                <ChevronDown
                  size={19}
                  className={`text-gray-400 shrink-0 transition-transform ${
                    openFAQ === index ? "rotate-180" : ""
                  }`}
                />
              </button>

              {openFAQ === index && (
                <div className="px-5 pb-5 text-gray-400 text-sm leading-6 border-t border-white/10 pt-4">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}

          {filteredFAQs.length === 0 && (
            <p className="text-gray-400 bg-[#151E30] rounded-xl p-5">
              No matching questions found.
            </p>
          )}
        </div>
      </section>

      {/* CONTACT SUPPORT */}
      <section className="bg-[#151E30] border border-white/10 rounded-2xl p-7">
        <div className="flex items-center gap-3 mb-3">
          <MessageCircle className="text-purple-400" size={25} />

          <h3 className="text-xl font-bold text-white">
            Still need help?
          </h3>
        </div>

        <p className="text-gray-400 text-sm mb-5">
          Can't find what you're looking for? Contact our support team.
        </p>

        <a
          href="mailto:support@example.com"
          className="inline-flex items-center gap-2 bg-purple-600 hover:bg-purple-500 text-white px-5 py-3 rounded-xl text-sm transition"
        >
          <Mail size={17} />
          Contact Support
        </a>

        <p className="text-gray-500 text-xs mt-3">
          Replace support@example.com with your actual support email.
        </p>
      </section>

    </div>
  );
}

export default HelpCenter;
