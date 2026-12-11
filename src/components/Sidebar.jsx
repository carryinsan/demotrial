import React from 'react';
import { 
  LayoutDashboard, 
  Users, 
  FolderKanban, 
  DollarSign, 
  Package, 
  UserCheck, 
  LifeBuoy, 
  BarChart3, 
  Cpu, 
  Bell, 
  Settings, 
  ChevronLeft, 
  ChevronRight,
  ShieldAlert,
  Sparkles,
  LogOut,
  Building2
} from 'lucide-react';
import { useNexus } from '../store/nexusStore';

export default function Sidebar({ currentModule, setCurrentModule }) {
  const { 
    sidebarCollapsed, 
    setSidebarCollapsed, 
    currentUser, 
    notifications, 
    tickets, 
    inventory,
    logout
  } = useNexus();

  // Helper to count unread or pending items for badges
  const unreadNotificationsCount = notifications ? notifications.filter(n => !n.read).length : 0;
  const openTicketsCount = tickets ? tickets.filter(t => t.status !== 'Resolved' && t.status !== 'Closed').length : 0;
  const lowStockCount = inventory ? inventory.filter(i => i.stock <= i.threshold).length : 0;

  const navigationItems = [
    { 
      id: 'commandCenter', 
      label: 'Executive Command Center', 
      icon: LayoutDashboard, 
      module: 'CommandCenter',
      roles: ['Super Administrator', 'Company Administrator', 'Finance Manager', 'Sales Manager', 'Project Manager', 'HR Manager', 'Employee']
    },
    { 
      id: 'crm', 
      label: 'CRM & Intelligence', 
      icon: Users, 
      module: 'CRM',
      roles: ['Super Administrator', 'Company Administrator', 'Sales Manager', 'Employee']
    },
    { 
      id: 'projects', 
      label: 'Project Management', 
      icon: FolderKanban, 
      module: 'Projects',
      roles: ['Super Administrator', 'Company Administrator', 'Project Manager', 'Employee']
    },
    { 
      id: 'finance', 
      label: 'Finance & Accounting', 
      icon: DollarSign, 
      module: 'Finance',
      badge: '₹',
      roles: ['Super Administrator', 'Company Administrator', 'Finance Manager']
    },
    { 
      id: 'inventory', 
      label: 'Inventory & Supply', 
      icon: Package, 
      module: 'Inventory',
      badge: lowStockCount > 0 ? lowStockCount : null,
      badgeColor: 'bg-amber-500/20 text-amber-400 border border-amber-500/30',
      roles: ['Super Administrator', 'Company Administrator', 'Finance Manager', 'Employee']
    },
    { 
      id: 'hr', 
      label: 'Human Resources', 
      icon: UserCheck, 
      module: 'HR',
      roles: ['Super Administrator', 'Company Administrator', 'HR Manager', 'Employee']
    },
    { 
      id: 'support', 
      label: 'Customer Support', 
      icon: LifeBuoy, 
      module: 'Support',
      badge: openTicketsCount > 0 ? openTicketsCount : null,
      badgeColor: 'bg-blue-500/20 text-blue-400 border border-blue-500/30',
      roles: ['Super Administrator', 'Company Administrator', 'Sales Manager', 'Project Manager', 'Employee']
    },
    { 
      id: 'bi', 
      label: 'Business Intelligence', 
      icon: BarChart3, 
      module: 'BI',
      roles: ['Super Administrator', 'Company Administrator', 'Finance Manager', 'Sales Manager']
    },
    { 
      id: 'automation', 
      label: 'Automation Studio', 
      icon: Cpu, 
      module: 'Automation',
      roles: ['Super Administrator', 'Company Administrator']
    },
    { 
      id: 'notifications', 
      label: 'Notifications & Activity', 
      icon: Bell, 
      module: 'Notifications',
      badge: unreadNotificationsCount > 0 ? unreadNotificationsCount : null,
      badgeColor: 'bg-red-500/20 text-red-400 border border-red-500/30',
      roles: ['Super Administrator', 'Company Administrator', 'Finance Manager', 'Sales Manager', 'Project Manager', 'HR Manager', 'Employee']
    },
    { 
      id: 'settings', 
      label: 'Settings & Admin', 
      icon: Settings, 
      module: 'Settings',
      roles: ['Super Administrator', 'Company Administrator']
    }
  ];

  // Filter navigation items based on current user role
  const filteredNavItems = navigationItems.filter(item => {
    if (!currentUser) return true;
    if (currentUser.role === 'Super Administrator' || currentUser.role === 'Company Administrator') return true;
    return item.roles.includes(currentUser.role);
  });

  return (
    <aside 
      aria-label="Sidebar Navigation"
      className={`relative flex flex-col bg-nexus-900 border-r border-nexus-700/50 transition-all duration-300 z-30 select-none ${
        sidebarCollapsed ? 'w-20' : 'w-72'
      }`}
    >
      {/* Brand Header */}
      <div className="flex items-center justify-between h-16 px-4 border-b border-nexus-700/50 bg-nexus-950/40">
        <div className={`flex items-center gap-3 overflow-hidden ${sidebarCollapsed ? 'justify-center w-full' : ''}`}>
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-cyan-400 flex items-center justify-center shadow-lg shadow-blue-500/25 flex-shrink-0">
            <Sparkles className="w-5 h-5 text-white animate-pulse" />
          </div>
          {!sidebarCollapsed && (
            <div className="flex flex-col truncate">
              <span className="font-bold text-lg tracking-tight bg-gradient-to-r from-white via-slate-100 to-slate-400 bg-clip-text text-transparent">
                NEXUS
              </span>
              <span className="text-[10px] font-mono tracking-widest text-blue-400 uppercase font-semibold">
                Enterprise OS
              </span>
            </div>
          )}
        </div>

        {/* Collapse toggle button */}
        {!sidebarCollapsed && (
          <button 
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-nexus-800 transition-colors"
            title="Collapse sidebar"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Expand button if collapsed */}
      {sidebarCollapsed && (
        <div className="px-2 py-2 flex justify-center border-b border-nexus-700/50">
          <button 
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-nexus-800 transition-colors"
            title="Expand sidebar"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Navigation List */}
      <div className="flex-1 overflow-y-auto px-3 py-4 space-y-1.5 scrollbar-thin">
        {!sidebarCollapsed && (
          <div className="px-3 pb-2 text-[11px] font-mono font-semibold text-slate-500 uppercase tracking-wider">
            Core Modules
          </div>
        )}

        {filteredNavItems.map((item) => {
          const IconComponent = item.icon;
          const isActive = currentModule === item.module;

          return (
            <button
              key={item.id}
              onClick={() => setCurrentModule(item.module)}
              title={sidebarCollapsed ? item.label : undefined}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl font-medium text-sm transition-all group relative ${
                isActive 
                  ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md shadow-blue-600/20 font-semibold' 
                  : 'text-slate-400 hover:text-slate-100 hover:bg-nexus-800/80'
              } ${sidebarCollapsed ? 'justify-center px-2' : ''}`}
            >
              <IconComponent className={`w-5 h-5 flex-shrink-0 transition-transform group-hover:scale-110 ${
                isActive ? 'text-white' : 'text-slate-400 group-hover:text-blue-400'
              }`} />

              {!sidebarCollapsed && (
                <span className="truncate flex-1 text-left">{item.label}</span>
              )}

              {/* Badge indicator */}
              {item.badge && (
                sidebarCollapsed ? (
                  <span className="absolute top-1 right-1 w-2.5 h-2.5 rounded-full bg-blue-500 ring-2 ring-nexus-900" />
                ) : (
                  <span className={`px-2 py-0.5 text-xs font-mono rounded-full font-bold ${item.badgeColor || 'bg-blue-500/20 text-blue-300'}`}>
                    {item.badge}
                  </span>
                )
              )}

              {/* Tooltip when collapsed */}
              {sidebarCollapsed && (
                <div className="absolute left-full ml-3 px-3 py-1.5 bg-nexus-800 text-white text-xs font-medium rounded-lg shadow-xl opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap z-50 border border-nexus-700">
                  {item.label}
                </div>
              )}
            </button>
          );
        })}
      </div>

      {/* Tenant / Organization Quick Status */}
      {!sidebarCollapsed && (
        <div className="mx-3 mb-3 p-3 rounded-xl bg-nexus-950/60 border border-nexus-700/50 flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-nexus-800 border border-nexus-700 flex items-center justify-center text-blue-400 font-bold flex-shrink-0">
            <Building2 className="w-4 h-4" />
          </div>
          <div className="flex flex-col truncate">
            <span className="text-xs font-semibold text-slate-200 truncate">NEXUS Global Corp</span>
            <span className="text-[10px] text-emerald-400 font-mono flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Enterprise Tier
            </span>
          </div>
        </div>
      )}

      {/* User Session Footer */}
      <div className="p-3 border-t border-nexus-700/50 bg-nexus-950/80">
        {sidebarCollapsed ? (
          <div className="flex flex-col items-center gap-3">
            <div 
              className="w-10 h-10 rounded-full bg-blue-600/30 border border-blue-500/40 flex items-center justify-center text-blue-300 font-bold text-sm cursor-pointer"
              title={`${currentUser?.name || 'User'} (${currentUser?.role || 'Employee'})`}
            >
              {currentUser?.name ? currentUser.name.split(' ').map(n => n[0]).join('') : 'NX'}
            </div>
            <button 
              onClick={logout} 
              className="p-2 text-slate-400 hover:text-red-400 hover:bg-nexus-800 rounded-lg transition-colors"
              title="Logout"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3 truncate">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold text-sm shadow-inner flex-shrink-0">
                {currentUser?.name ? currentUser.name.split(' ').map(n => n[0]).join('') : 'NX'}
              </div>
              <div className="flex flex-col truncate">
                <span className="text-sm font-semibold text-slate-200 truncate">
                  {currentUser?.name || 'Administrator'}
                </span>
                <span className="text-[11px] text-slate-400 truncate flex items-center gap-1 font-mono">
                  <ShieldAlert className="w-3 h-3 text-blue-400 inline" />
                  {currentUser?.role || 'Super Administrator'}
                </span>
              </div>
            </div>
            <button 
              onClick={logout} 
              className="p-2 rounded-lg text-slate-400 hover:text-red-400 hover:bg-nexus-800 transition-colors flex-shrink-0"
              title="Sign out of Nexus OS"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </aside>
  );
}