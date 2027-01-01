
import { useState } from "react";

import {
  Search,
  Bell,
  CalendarDays,
  ChevronDown,
  X,
  Check,
  CheckCheck,
  Ticket,
  Users,
  Sparkles,
  Clock,
} from "lucide-react";

function Header({ activePage, onNavigate }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [showSearch, setShowSearch] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title: "New Support Ticket",
      message: "Ahmed Khan submitted a new support ticket.",
      time: "5 minutes ago",
      type: "ticket",
      read: false,
    },
    {
      id: 2,
      title: "New Customer Added",
      message: "Sarah Ali was added to your customer list.",
      time: "20 minutes ago",
      type: "customer",
      read: false,
    },
    {
      id: 3,
      title: "AI Resolution Completed",
      message: "AI Assistant successfully resolved a support query.",
      time: "1 hour ago",
      type: "ai",
      read: false,
    },
    {
      id: 4,
      title: "Ticket Status Updated",
      message: "Ticket #1042 has been marked as resolved.",
      time: "3 hours ago",
      type: "ticket",
      read: true,
    },
  ]);

  const pageContent = {
    Dashboard: {
      title: "Dashboard Overview",
      description: "Welcome back! Here's what's happening today.",
    },
    Customers: {
      title: "Customer Management",
      description: "Manage and track all your customers in one place.",
    },
    Tickets: {
      title: "Support Tickets",
      description: "Manage customer support requests and ticket status.",
    },
    Analytics: {
      title: "Analytics Overview",
      description: "Track your business performance and growth.",
    },
    "AI Assistant": {
      title: "AI Assistant",
      description: "Get intelligent insights and assistance for your business.",
    },
    "Help Center": {
      title: "Help & Support",
      description: "Find answers and get help with your workspace.",
    },
    Settings: {
      title: "Account Settings",
      description: "Manage your workspace preferences and settings.",
    },
  };

  const currentPage = pageContent[activePage] || pageContent.Dashboard;

  const pages = Object.keys(pageContent);

  const filteredPages = pages.filter((page) =>
    page.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const unreadCount = notifications.filter(
    (notification) => !notification.read
  ).length;

  const handleNavigate = (page) => {
    onNavigate(page);
    setSearchQuery("");
    setShowSearch(false);
  };

  const markAsRead = (id) => {
    setNotifications((prev) =>
      prev.map((notification) =>
        notification.id === id
          ? { ...notification, read: true }
          : notification
      )
    );
  };

  const markAllAsRead = () => {
    setNotifications((prev) =>
      prev.map((notification) => ({
        ...notification,
        read: true,
      }))
    );
  };

  const clearNotifications = () => {
    setNotifications([]);
  };

  const getNotificationIcon = (type) => {
    switch (type) {
      case "ticket":
        return <Ticket size={18} className="text-cyan-400" />;

      case "customer":
        return <Users size={18} className="text-purple-400" />;

      case "ai":
        return <Sparkles size={18} className="text-pink-400" />;

      default:
        return <Bell size={18} className="text-gray-400" />;
    }
  };

  return (
    <header className="w-full flex items-center justify-between gap-6 mb-8">

      {/* Page Title */}
      <div>
        <h1 className="text-2xl font-bold text-white">
          {currentPage.title}
        </h1>

        <p className="text-sm text-gray-400 mt-1">
          {currentPage.description}
        </p>
      </div>

      {/* Right Actions */}
      <div className="flex items-center gap-4">

        {/* Global Search */}
        <div className="relative w-64">

          <div className="flex items-center gap-2 bg-[#151E30] border border-white/10 rounded-xl px-4 py-3">
            <Search size={18} className="text-gray-400" />

            <input
              type="text"
              value={searchQuery}
              onFocus={() => {
                setShowSearch(true);
                setShowNotifications(false);
              }}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setShowSearch(true);
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter" && filteredPages.length > 0) {
                  handleNavigate(filteredPages[0]);
                }

                if (e.key === "Escape") {
                  setShowSearch(false);
                  setSearchQuery("");
                }
              }}
              placeholder="Search pages..."
              className="bg-transparent outline-none text-sm text-white placeholder-gray-500 w-full"
            />

            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="text-gray-400 hover:text-white"
              >
                <X size={16} />
              </button>
            )}
          </div>

          {/* Search Results */}
          {showSearch && searchQuery && (
            <div className="absolute top-full left-0 mt-2 w-full bg-[#151E30] border border-white/10 rounded-xl shadow-2xl z-50 overflow-hidden">

              {filteredPages.length > 0 ? (
                filteredPages.map((page) => (
                  <button
                    key={page}
                    onClick={() => handleNavigate(page)}
                    className="w-full text-left px-4 py-3 text-sm text-gray-300 hover:bg-purple-500/20 hover:text-white transition"
                  >
                    <div className="flex items-center gap-3">
                      <Search size={14} className="text-purple-400" />
                      {page}
                    </div>
                  </button>
                ))
              ) : (
                <p className="px-4 py-4 text-sm text-gray-400">
                  No matching pages found.
                </p>
              )}

            </div>
          )}
        </div>

        {/* Date */}
        <button className="flex items-center gap-2 bg-[#151E30] border border-white/10 rounded-xl px-4 py-3 text-sm text-gray-300">
          <CalendarDays size={17} />
          Today
        </button>

        {/* Notification System */}
        <div className="relative">

          <button
            onClick={() => {
              setShowNotifications(!showNotifications);
              setShowSearch(false);
            }}
            className="relative p-3 bg-[#151E30] border border-white/10 rounded-xl text-gray-300 hover:border-purple-400/40 transition"
          >
            <Bell size={19} />

            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 min-w-5 h-5 px-1 bg-purple-500 rounded-full text-white text-xs flex items-center justify-center font-semibold">
                {unreadCount}
              </span>
            )}
          </button>

          {/* Notification Dropdown */}
          {showNotifications && (
            <div className="absolute top-full right-0 mt-3 w-96 bg-[#151E30] border border-white/10 rounded-2xl shadow-2xl z-50 overflow-hidden">

              {/* Dropdown Header */}
              <div className="flex items-center justify-between p-4 border-b border-white/10">

                <div>
                  <h3 className="text-white font-semibold">
                    Notifications
                  </h3>

                  <p className="text-xs text-gray-400 mt-1">
                    You have {unreadCount} unread notifications
                  </p>
                </div>

                <button
                  onClick={markAllAsRead}
                  disabled={unreadCount === 0}
                  className="flex items-center gap-1 text-xs text-purple-400 hover:text-purple-300 disabled:text-gray-600 disabled:cursor-not-allowed transition"
                >
                  <CheckCheck size={15} />
                  Mark all read
                </button>

              </div>

              {/* Notification List */}
              <div className="max-h-96 overflow-y-auto">

                {notifications.length > 0 ? (
                  notifications.map((notification) => (
                    <div
                      key={notification.id}
                      className={`flex gap-3 p-4 border-b border-white/5 transition ${
                        notification.read
                          ? "opacity-60"
                          : "bg-purple-500/5"
                      }`}
                    >

                      {/* Icon */}
                      <div className="w-10 h-10 shrink-0 rounded-xl bg-white/5 flex items-center justify-center">
                        {getNotificationIcon(notification.type)}
                      </div>

                      {/* Content */}
                      <div className="flex-1 min-w-0">

                        <div className="flex items-center justify-between gap-2">

                          <h4 className="text-sm font-semibold text-white">
                            {notification.title}
                          </h4>

                          {!notification.read && (
                            <span className="w-2 h-2 shrink-0 bg-purple-400 rounded-full"></span>
                          )}

                        </div>

                        <p className="text-xs text-gray-400 mt-1 leading-relaxed">
                          {notification.message}
                        </p>

                        <div className="flex items-center justify-between mt-3">

                          <span className="flex items-center gap-1 text-xs text-gray-500">
                            <Clock size={12} />
                            {notification.time}
                          </span>

                          {!notification.read && (
                            <button
                              onClick={() => markAsRead(notification.id)}
                              className="flex items-center gap-1 text-xs text-purple-400 hover:text-purple-300"
                            >
                              <Check size={13} />
                              Mark read
                            </button>
                          )}

                        </div>

                      </div>
                    </div>
                  ))
                ) : (
                  <div className="py-12 text-center">

                    <Bell
                      size={30}
                      className="text-gray-600 mx-auto mb-3"
                    />

                    <p className="text-sm text-gray-300">
                      No notifications
                    </p>

                    <p className="text-xs text-gray-500 mt-1">
                      You're all caught up!
                    </p>

                  </div>
                )}

              </div>

              {/* Dropdown Footer */}
              {notifications.length > 0 && (
                <div className="p-3 border-t border-white/10">

                  <button
                    onClick={clearNotifications}
                    className="w-full text-center text-xs text-red-400 hover:text-red-300 py-2 transition"
                  >
                    Clear all notifications
                  </button>

                </div>
              )}

            </div>
          )}

        </div>

        {/* Profile */}
        <div className="flex items-center gap-3 border-l border-white/10 pl-4">
          <div className="w-10 h-10 rounded-full bg-linear-to-br from-purple-500 to-cyan-400 flex items-center justify-center font-bold text-white">
            AD
          </div>

          <div>
            <p className="text-sm font-semibold text-white">
              Admin User
            </p>

            <p className="text-xs text-gray-400">
              Administrator
            </p>
          </div>

          <ChevronDown size={16} className="text-gray-400" />
        </div>

      </div>
    </header>
  );
}

export default Header;
