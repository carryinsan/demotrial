import React, { useState } from 'react';
import { 
  Search, 
  Command, 
  Bell, 
  Moon, 
  Sun, 
  Shield, 
  ChevronRight, 
  Menu, 
  X,
  CheckCircle2,
  AlertCircle,
  Clock,
  Info,
  User,
  LogOut,
  Sliders,
  HelpCircle,
  ExternalLink
} from 'lucide-react';
import { useNexus } from '../store/nexusStore';

export default function Header({ toggleSidebar, isSidebarOpen }) {
  const { 
    currentUser, 
    setCurrentUser, 
    users, 
    notifications, 
    markNotificationAsRead, 
    clearAllNotifications, 
    setIsCommandPaletteOpen 
  } = useNexus();

  const [isDarkMode, setIsDarkMode] = useState(true);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showRoleSwitcher, setShowRoleSwitcher] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const unreadNotifications = notifications.filter(n => !n.read);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
    if (!isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setIsCommandPaletteOpen(true);
    }
  };

  const getRoleBadgeColor = (role) => {
    switch (role) {
      case 'Super Administrator': return 'bg-purple-500/10 text-purple-400 border-purple-500/20';
      case 'Company Administrator': return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
      case 'Finance Manager': return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
      case 'Sales Manager': return 'bg-amber-500/10 text-amber-400 border-amber-500/20';
      case 'Project Manager': return 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20';
      case 'HR Manager': return 'bg-rose-500/10 text-rose-400 border-rose-500/20';
      default: return 'bg-slate-500/10 text-slate-400 border-slate-500/20';
    }
  };

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'success': return <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />;
      case 'alert': return <AlertCircle className="w-4 h-4 text-amber-400 shrink-0" />;
      case 'error': return <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />;
      default: return <Info className="w-4 h-4 text-blue-400 shrink-0" />;
    }
  };

  return (
    <header className="h-16 border-b border-slate-800 bg-nexus-900/90 backdrop-blur-md sticky top-0 z-30 px-4 lg:px-6 flex items-center justify-between transition-all">
      {/* Left section: Sidebar toggle & Global Search / Command Bar */}
      <div className="flex items-center space-x-4 flex-1 max-w-2xl">
        <button
          onClick={toggleSidebar}
          className="p-2 text-slate-400 hover:text-slate-100 hover:bg-slate-800 rounded-lg transition-colors lg:hidden"
          aria-label="Toggle Sidebar"
        >
          {isSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>

        {/* Command Palette Trigger / Search Bar */}
        <div className="relative flex-1 max-w-lg">
          <form onSubmit={handleSearchSubmit} className="relative flex items-center">
            <Search className="absolute left-3.5 w-4 h-4 text-slate-400 pointer-events-none" />
            <input
              type="text"
              placeholder="Search customers, projects, invoices, or type '>' for commands..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setIsCommandPaletteOpen(true)}
              className="w-full bg-nexus-950/80 border border-slate-800 rounded-lg pl-10 pr-16 py-2 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all font-sans"
            />
            <div className="absolute right-2.5 flex items-center space-x-1">
              <kbd className="hidden sm:inline-flex items-center px-1.5 py-0.5 text-[10px] font-mono text-slate-400 bg-slate-800 border border-slate-700 rounded">
                ⌘K
              </kbd>
            </div>
          </form>
        </div>
      </div>

      {/* Right section: Quick actions, Notifications, User Profile & Role Switcher */}
      <div className="flex items-center space-x-3">
        {/* Role Switcher Button */}
        <div className="relative">
          <button
            onClick={() => {
              setShowRoleSwitcher(!showRoleSwitcher);
              setShowNotifications(false);
              setShowProfileMenu(false);
            }}
            className={`hidden md:flex items-center space-x-2 px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors ${getRoleBadgeColor(currentUser.role)}`}
            title="Switch Active User Role for RBAC Testing"
          >
            <Shield className="w-3.5 h-3.5" />
            <span className="max-w-[140px] truncate">{currentUser.role}</span>
          </button>

          {/* Role Switcher Dropdown */}
          {showRoleSwitcher && (
            <div className="absolute right-0 mt-2 w-72 bg-nexus-900 border border-slate-800 rounded-xl shadow-2xl py-2 z-50 animate-in fade-in zoom-in-95 duration-150">
              <div className="px-3 py-2 border-b border-slate-800 flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Switch Persona (RBAC)</span>
                <span className="text-[10px] bg-blue-500/10 text-blue-400 px-1.5 py-0.5 rounded border border-blue-500/20 font-mono">Live Simulation</span>
              </div>
              <div className="max-h-80 overflow-y-auto py-1">
                {users.map((u) => (
                  <button
                    key={u.id}
                    onClick={() => {
                      setCurrentUser(u);
                      setShowRoleSwitcher(false);
                    }}
                    className={`w-full text-left px-3 py-2.5 flex items-center justify-between hover:bg-slate-800/60 transition-colors ${currentUser.id === u.id ? 'bg-blue-600/10 border-l-2 border-blue-500' : ''}`}
                  >
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white text-xs font-bold">
                        {u.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <p className="text-xs font-medium text-slate-200">{u.name}</p>
                        <p className="text-[11px] text-slate-400">{u.role}</p>
                      </div>
                    </div>
                    {currentUser.id === u.id && (
                      <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0" />
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Theme Toggle */}
        <button
          onClick={toggleDarkMode}
          className="p-2 text-slate-400 hover:text-slate-100 hover:bg-slate-800 rounded-lg transition-colors"
          title={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
          aria-label="Toggle Theme"
        >
          {isDarkMode ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-blue-400" />}
        </button>

        {/* Notification Bell */}
        <div className="relative">
          <button
            onClick={() => {
              setShowNotifications(!showNotifications);
              setShowRoleSwitcher(false);
              setShowProfileMenu(false);
            }}
            className="p-2 text-slate-400 hover:text-slate-100 hover:bg-slate-800 rounded-lg transition-colors relative"
            aria-label="Notifications"
          >
            <Bell className="w-5 h-5" />
            {unreadNotifications.length > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-blue-500 rounded-full ring-2 ring-nexus-900 animate-pulse" />
            )}
          </button>

          {/* Notifications Dropdown */}
          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-nexus-900 border border-slate-800 rounded-xl shadow-2xl py-2 z-50 animate-in fade-in zoom-in-95 duration-150">
              <div className="px-4 py-3 border-b border-slate-800 flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <span className="text-xs font-semibold text-slate-200 uppercase tracking-wider">Notifications</span>
                  {unreadNotifications.length > 0 && (
                    <span className="bg-blue-500/20 text-blue-400 text-[10px] font-bold px-1.5 py-0.5 rounded-full border border-blue-500/30">
                      {unreadNotifications.length} new
                    </span>
                  )}
                </div>
                {notifications.length > 0 && (
                  <button
                    onClick={() => clearAllNotifications()}
                    className="text-xs text-slate-400 hover:text-blue-400 transition-colors"
                  >
                    Mark all read
                  </button>
                )}
              </div>

              <div className="max-h-80 overflow-y-auto divide-y divide-slate-800/60">
                {notifications.length === 0 ? (
                  <div className="py-8 text-center">
                    <Bell className="w-8 h-8 text-slate-600 mx-auto mb-2" />
                    <p className="text-xs text-slate-400">No new notifications</p>
                  </div>
                ) : (
                  notifications.map((item) => (
                    <div
                      key={item.id}
                      onClick={() => markNotificationAsRead(item.id)}
                      className={`p-3.5 hover:bg-slate-800/50 transition-colors cursor-pointer flex items-start space-x-3 ${!item.read ? 'bg-slate-800/20' : ''}`}
                    >
                      <div className="mt-0.5">
                        {getNotificationIcon(item.type)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <p className={`text-xs font-medium truncate ${!item.read ? 'text-slate-100 font-semibold' : 'text-slate-300'}`}>
                            {item.title}
                          </p>
                          <span className="text-[10px] text-slate-500 ml-2 whitespace-nowrap">{item.time}</span>
                        </div>
                        <p className="text-xs text-slate-400 mt-1 line-clamp-2">{item.message}</p>
                      </div>
                      {!item.read && (
                        <span className="w-2 h-2 bg-blue-500 rounded-full shrink-0 self-center" />
                      )}
                    </div>
                  ))
                )}
              </div>

              <div className="px-4 py-2.5 border-t border-slate-800 text-center">
                <span className="text-[11px] text-slate-500">Nexus Enterprise Event Stream</span>
              </div>
            </div>
          )}
        </div>

        {/* User Profile Menu */}
        <div className="relative">
          <button
            onClick={() => {
              setShowProfileMenu(!showProfileMenu);
              setShowRoleSwitcher(false);
              setShowNotifications(false);
            }}
            className="flex items-center space-x-2 p-1.5 hover:bg-slate-800 rounded-lg transition-colors group"
          >
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-600 via-indigo-600 to-cyan-500 flex items-center justify-center text-white text-xs font-bold shadow-inner">
              {currentUser.name.split(' ').map(n => n[0]).join('')}
            </div>
            <div className="hidden xl:block text-left">
              <p className="text-xs font-medium text-slate-200 group-hover:text-white">{currentUser.name}</p>
              <p className="text-[10px] text-slate-400 truncate max-w-[120px]">{currentUser.email}</p>
            </div>
          </button>

          {/* Profile Dropdown */}
          {showProfileMenu && (
            <div className="absolute right-0 mt-2 w-64 bg-nexus-900 border border-slate-800 rounded-xl shadow-2xl py-2 z-50 animate-in fade-in zoom-in-95 duration-150">
              <div className="px-4 py-3 border-b border-slate-800">
                <p className="text-xs font-semibold text-slate-200">{currentUser.name}</p>
                <p className="text-xs text-slate-400 truncate mt-0.5">{currentUser.email}</p>
                <div className="mt-2 inline-flex items-center px-2 py-0.5 rounded text-[10px] font-medium bg-blue-500/10 text-blue-400 border border-blue-500/20">
                  {currentUser.role}
                </div>
              </div>

              <div className="py-1">
                <button
                  onClick={() => {
                    setIsCommandPaletteOpen(true);
                    setShowProfileMenu(false);
                  }}
                  className="w-full px-4 py-2 text-xs text-slate-300 hover:bg-slate-800 flex items-center justify-between transition-colors"
                >
                  <span className="flex items-center space-x-2">
                    <Command className="w-4 h-4 text-slate-400" />
                    <span>Command Palette</span>
                  </span>
                  <kbd className="font-mono text-[10px] text-slate-500 bg-slate-800 px-1.5 py-0.5 rounded border border-slate-700">⌘K</kbd>
                </button>
                <button
                  onClick={() => {
                    setShowRoleSwitcher(true);
                    setShowProfileMenu(false);
                  }}
                  className="w-full md:hidden px-4 py-2 text-xs text-slate-300 hover:bg-slate-800 flex items-center space-x-2 transition-colors"
                >
                  <Shield className="w-4 h-4 text-slate-400" />
                  <span>Switch Role</span>
                </button>
              </div>

              <div className="border-t border-slate-800 py-1">
                <div className="px-4 py-2 text-[10px] uppercase font-semibold text-slate-500 tracking-wider">Organization</div>
                <div className="px-4 py-1 text-xs text-slate-300 font-medium">NEXUS ENTERPRISE OS</div>
                <div className="px-4 py-0.5 text-[11px] text-slate-400 font-mono">Tenant ID: nxs_prod_8841a</div>
              </div>

              <div className="border-t border-slate-800 pt-1">
                <button
                  onClick={() => {
                    alert('Session securely signed out. Switch role to re-authenticate.');
                    setShowProfileMenu(false);
                  }}
                  className="w-full px-4 py-2 text-xs text-rose-400 hover:bg-rose-500/10 flex items-center space-x-2 transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Sign out session</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}