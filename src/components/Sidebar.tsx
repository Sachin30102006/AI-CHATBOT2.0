import { Search, Pen, Clock, Settings, User, Plus } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { VscRobot } from "react-icons/vsc";
import { toast } from 'sonner';

interface SidebarProps {
  onNewChat: () => void;
  currentView: string;
  setCurrentView: (view: string) => void;
}

export function Sidebar({ onNewChat, currentView, setCurrentView }: SidebarProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const navItems = [
    { id: 'search', icon: Search, label: 'Search' },
    { id: 'write', icon: Pen, label: 'Notes' },
    { id: 'history', icon: Clock, label: 'History' },
  ];

  const bottomItems = [
    { id: 'settings', icon: Settings, label: 'Settings' },
  ];

  const handleNavClick = (id: string) => {
    setCurrentView(id);
    toast.success(`Switched to ${id.charAt(0).toUpperCase() + id.slice(1)}`);
  };

  const handleNewChat = () => {
    onNewChat();
    setCurrentView('write');
    toast.success('Started new chat');
  };

  return (
    <>
      {/* ===== Invisible Hover Zone (expands sidebar even when collapsed) ===== */}
      <div
        className="fixed left-0 top-0 h-screen w-3 z-40"
        onMouseEnter={() => setIsExpanded(true)}
      ></div>

      {/* ===== Actual Sidebar ===== */}
      <motion.aside
        initial={{ x: -20, opacity: 0 }}
        animate={{
          x: 0,
          opacity: 1,
          width: isExpanded ? 240 : 60,
        }}
        transition={{ duration: 0.25, ease: "easeInOut" }}
        className="
          fixed
          inset-y-0
          left-0
          z-50
          h-screen
          bg-white/[0.02]
          border-r border-white/[0.05]
          backdrop-blur-xl
          flex flex-col justify-between
          group
        "
        onMouseEnter={() => setIsExpanded(true)}
        onMouseLeave={() => setIsExpanded(false)}
      >

        {/* ---------- TOP SECTION ---------- */}
        <div className="p-3 border-b border-white/[0.05] flex flex-col items-center gap-3">
          {/* Logo */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-1.5 cursor-pointer justify-center"
          >
            <div className="w-8 h-8 rounded bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center shadow-lg shadow-purple-500/20">
              <VscRobot className="text-white w-5 h-5" />
            </div>

            <AnimatePresence>
              {isExpanded && (
                <motion.span
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.2, delay: 0.05 }}
                  className="text-xs bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent"
                >
                  AI Assistant
                </motion.span>
              )}
            </AnimatePresence>
          </motion.div>

          {/* New Chat Button */}
          <AnimatePresence>
            {isExpanded ? (
              <motion.button
                onClick={handleNewChat}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2, delay: 0.1 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                className="w-full py-1.5 px-2 rounded bg-gradient-to-r from-purple-500 to-pink-500 text-white flex items-center justify-center gap-1.5 shadow-lg shadow-purple-500/30 transition-all duration-300 hover:shadow-purple-500/50"
              >
                <Plus size={14} />
                <span className="text-[10px]">New Chat</span>
              </motion.button>
            ) : (
              <motion.button
                onClick={handleNewChat}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-8 h-8 rounded bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center shadow-lg shadow-purple-500/30 transition-all duration-300 hover:shadow-purple-500/50"
              >
                <Plus size={14} />
              </motion.button>
            )}
          </AnimatePresence>
        </div>

        {/* ---------- NAV SECTION ---------- */}
        <div className="flex-1 px-1.5 py-4 flex flex-col items-center justify-center gap-3">
          {navItems.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                whileHover={{ scale: 1.05, x: 2 }}
                whileTap={{ scale: 0.97 }}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className={`relative rounded flex items-center transition-all duration-300 overflow-hidden ${
                  isExpanded
                    ? 'px-2 py-1.5 justify-start gap-1.5'
                    : 'w-8 h-8 mx-auto justify-center'
                } ${
                  currentView === item.id
                    ? 'bg-purple-500/20 text-purple-400'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {currentView === item.id && (
                  <motion.div
                    layoutId="activeGlow"
                    className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30 rounded"
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  />
                )}

                <Icon size={14} className="shrink-0 relative z-10" />

                <AnimatePresence>
                  {isExpanded && (
                    <motion.span
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      transition={{ duration: 0.2, delay: 0.05 }}
                      className="text-[10px] relative z-10"
                    >
                      {item.label}
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>
            );
          })}
        </div>

        {/* ---------- BOTTOM SECTION ---------- */}
        <div className="px-1.5 py-3 flex flex-col items-center justify-center gap-3 border-t border-white/[0.05]">
          {bottomItems.map((item) => {
            const Icon = item.icon;

            return (
              <motion.button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                whileHover={{ scale: 1.05, x: 2 }}
                whileTap={{ scale: 0.97 }}
                className={`relative rounded flex items-center transition-all duration-300 ${
                  isExpanded
                    ? 'px-2 py-1.5 justify-start gap-1.5'
                    : 'w-8 h-8 mx-auto justify-center'
                } ${
                  currentView === item.id
                    ? 'bg-purple-500/20 text-purple-400'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <Icon size={14} className="shrink-0" />

                <AnimatePresence>
                  {isExpanded && (
                    <motion.span
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      transition={{ duration: 0.2, delay: 0.05 }}
                      className="text-[10px]"
                    >
                      {item.label}
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>
            );
          })}

          {/* Profile */}
          <motion.button
            onClick={() => {
              setCurrentView('profile');
              toast.success('Viewing Profile');
            }}
            whileHover={{ scale: 1.05, x: 2 }}
            whileTap={{ scale: 0.97 }}
            className={`w-full relative rounded flex items-center transition-all duration-300 ${
              isExpanded
                ? 'px-2 py-1.5 justify-start gap-1.5'
                : 'w-8 h-8 mx-auto justify-center'
            } ${
              currentView === 'profile'
                ? 'bg-purple-500/20 text-purple-400'
                : 'text-gray-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <div className="w-6 h-6 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center shrink-0">
              <User size={12} />
            </div>

            <AnimatePresence>
              {isExpanded && (
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.2, delay: 0.05 }}
                  className="flex-1 flex items-center justify-between"
                >
                  <div className="text-left">
                    <div className="text-[10px] text-white">User</div>
                    <div className="text-[9px] text-gray-500">user@email.com</div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>
        </div>
      </motion.aside>
    </>
  );
}
