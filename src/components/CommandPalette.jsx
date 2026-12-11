import React, { useState, useEffect, useRef } from 'react';
import { 
  Search, 
  LayoutDashboard, 
  Users, 
  Briefcase, 
  DollarSign, 
  Package, 
  UserCheck, 
  LifeBuoy, 
  BarChart3, 
  Zap, 
  Bell, 
  Settings, 
  Plus, 
  ArrowRight, 
  FileText, 
  CheckSquare, 
  Building2, 
  Command, 
  Sparkles,
  Shield,
  Layers,
  HelpCircle,
  ExternalLink
} from 'lucide-react';
import useNexusStore from '../store/nexusStore';

export default function CommandPalette({ isOpen, onClose }) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef(null);
  
  const { 
    setActiveModule, 
    currentUser, 
    customers, 
    projects, 
    tasks, 
    invoices, 
    tickets,
    addToast,
    triggerWorkflow
  } = useNexusStore();

  // Focus input when opened
  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setSelectedIndex(0);
      setTimeout(() => {
        inputRef.current?.focus();
      }, 50);
    }
  }, [isOpen]);

  // Global keyboard shortcut (Cmd+K or Ctrl+K or /)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        // Toggle command palette via custom event or parent callback
        const event = new CustomEvent('toggle-command-palette');
        window.dispatchEvent(event);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  if (!isOpen) return null;

  // Build searchable items list
  const navigationItems = [
    { id: 'nav-command', label: 'Command Center', category: 'Navigation', icon: LayoutDashboard, action: () => { setActiveModule('command-center'); onClose(); } },
    { id: 'nav-crm', label: 'CRM & Customers', category: 'Navigation', icon: Users, action: () => { setActiveModule('crm'); onClose(); } },
    { id: 'nav-projects', label: 'Project Management', category: 'Navigation', icon: Briefcase, action: () => { setActiveModule('projects'); onClose(); } },
    { id: 'nav-finance', label: 'Finance & Accounting', category: 'Navigation', icon: DollarSign, action: () => { setActiveModule('finance'); onClose(); } },
    { id: 'nav-inventory', label: 'Inventory & Supply Chain', category: 'Navigation', icon: Package, action: () => { setActiveModule('inventory'); onClose(); } },
    { id: 'nav-hr', label: 'Human Resources', category: 'Navigation', icon: UserCheck, action: () => { setActiveModule('hr'); onClose(); } },
    { id: 'nav-support', label: 'Customer Support Tickets', category: 'Navigation', icon: LifeBuoy, action: () => { setActiveModule('support'); onClose(); } },
    { id: 'nav-bi', label: 'Business Intelligence Studio', category: 'Navigation', icon: BarChart3, action: () => { setActiveModule('bi'); onClose(); } },
    { id: 'nav-automation', label: 'Automation Studio', category: 'Navigation', icon: Zap, action: () => { setActiveModule('automation'); onClose(); } },
    { id: 'nav-notifications', label: 'Notifications & Activity', category: 'Navigation', icon: Bell, action: () => { setActiveModule('notifications'); onClose(); } },
    { id: 'nav-settings', label: 'Settings & Administration', category: 'Navigation', icon: Settings, action: () => { setActiveModule('settings'); onClose(); } },
  ];

  const quickActions = [
    { id: 'act-invoice', label: 'Create New Invoice', category: 'Quick Actions', icon: FileText, action: () => { setActiveModule('finance'); onClose(); addToast('Navigate to Finance to create a new invoice', 'info'); } },
    { id: 'act-customer', label: 'Add New Customer (CRM)', category: 'Quick Actions', icon: Users, action: () => { setActiveModule('crm'); onClose(); addToast('Navigate to CRM to add a customer', 'info'); } },
    { id: 'act-task', label: 'Create Project Task', category: 'Quick Actions', icon: CheckSquare, action: () => { setActiveModule('projects'); onClose(); addToast('Navigate to Projects to add a task', 'info'); } },
    { id: 'act-ticket', label: 'Submit Support Ticket', category: 'Quick Actions', icon: LifeBuoy, action: () => { setActiveModule('support'); onClose(); addToast('Navigate to Support to create a ticket', 'info'); } },
    { id: 'act-workflow', label: 'Run Automation Test', category: 'Quick Actions', icon: Sparkles, action: () => { 
      triggerWorkflow('manual_test_trigger', { user: currentUser.name });
      onClose();
      addToast('Executed test workflow trigger successfully!', 'success');
    } },
  ];

  // Dynamic search data from store
  const customerResults = (customers || []).slice(0, 5).map(c => ({
    id: `cust-${c.id}`,
    label: `Customer: ${c.name} (${c.company})`,
    category: 'Customers & CRM',
    icon: Building2,
    action: () => { setActiveModule('crm'); onClose(); addToast(`Opened customer: ${c.name}`, 'info'); }
  }));

  const projectResults = (projects || []).slice(0, 5).map(p => ({
    id: `proj-${p.id}`,
    label: `Project: ${p.name} [${p.status}]`,
    category: 'Projects',
    icon: Briefcase,
    action: () => { setActiveModule('projects'); onClose(); addToast(`Opened project: ${p.name}`, 'info'); }
  }));

  const invoiceResults = (invoices || []).slice(0, 5).map(inv => ({
    id: `inv-${inv.id}`,
    label: `Invoice #${inv.id} - ${inv.client} ($${inv.amount}) [${inv.status}]`,
    category: 'Finance',
    icon: DollarSign,
    action: () => { setActiveModule('finance'); onClose(); addToast(`Opened Invoice #${inv.id}`, 'info'); }
  }));

  const ticketResults = (tickets || []).slice(0, 5).map(t => ({
    id: `tix-${t.id}`,
    label: `Support Ticket #${t.id}: ${t.subject} [${t.priority}]`,
    category: 'Support',
    icon: LifeBuoy,
    action: () => { setActiveModule('support'); onClose(); addToast(`Opened Ticket #${t.id}`, 'info'); }
  }));

  const allItems = [
    ...navigationItems,
    ...quickActions,
    ...customerResults,
    ...projectResults,
    ...invoiceResults,
    ...ticketResults
  ];

  // Filter items based on query
  const filteredItems = query.trim() === '' 
    ? [...navigationItems.slice(0, 6), ...quickActions]
    : allItems.filter(item => item.label.toLowerCase().includes(query.toLowerCase()) || item.category.toLowerCase().includes(query.toLowerCase()));

  // Handle keyboard navigation inside palette
  const handleKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex(prev => (prev < filteredItems.length - 1 ? prev + 1 : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex(prev => (prev > 0 ? prev - 1 : filteredItems.length - 1));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (filteredItems[selectedIndex]) {
        filteredItems[selectedIndex].action();
      }
    } else if (e.key === 'Escape') {
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200">
      {/* Backdrop click to close */}
      <div className="absolute inset-0" onClick={onClose} />

      {/* Palette Container */}
      <div 
        className="relative w-full max-w-2xl bg-nexus-900 border border-slate-700/80 rounded-xl shadow-2xl overflow-hidden z-10 flex flex-col text-slate-100"
        onClick={e => e.stopPropagation()}
      >
        {/* Search Input Bar */}
        <div className="flex items-center px-4 py-3 border-b border-slate-800 bg-nexus-850">
          <Search className="w-5 h-5 text-blue-400 mr-3 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => { setQuery(e.target.value); setSelectedIndex(0); }}
            onKeyDown={handleKeyDown}
            placeholder="Type a command, search modules, customers, projects, invoices..."
            className="w-full bg-transparent border-none outline-none text-slate-100 placeholder-slate-500 text-sm sm:text-base font-medium"
          />
          <div className="hidden sm:flex items-center space-x-1 ml-2">
            <kbd className="px-2 py-0.5 text-xs font-mono bg-slate-800 text-slate-400 border border-slate-700 rounded">ESC</kbd>
          </div>
        </div>

        {/* Results List */}
        <div className="max-h-96 overflow-y-auto p-2 space-y-1">
          {filteredItems.length === 0 ? (
            <div className="py-12 text-center">
              <HelpCircle className="w-10 h-10 text-slate-600 mx-auto mb-3" />
              <p className="text-slate-400 font-medium">No matching commands or records found</p>
              <p className="text-xs text-slate-500 mt-1">Try searching for modules, customers, projects or shortcuts</p>
            </div>
          ) : (
            filteredItems.map((item, index) => {
              const IconComponent = item.icon || Command;
              const isSelected = index === selectedIndex;
              return (
                <div
                  key={item.id}
                  onClick={item.action}
                  onMouseEnter={() => setSelectedIndex(index)}
                  className={`flex items-center justify-between px-3 py-2.5 rounded-lg cursor-pointer transition-colors ${
                    isSelected 
                      ? 'bg-blue-600/20 border border-blue-500/40 text-white' 
                      : 'hover:bg-slate-800/60 text-slate-300 border border-transparent'
                  }`}
                >
                  <div className="flex items-center space-x-3 truncate">
                    <div className={`p-2 rounded-md ${isSelected ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-400'}`}>
                      <IconComponent className="w-4 h-4" />
                    </div>
                    <div className="truncate">
                      <p className="text-sm font-medium truncate">{item.label}</p>
                      <span className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold">{item.category}</span>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2 shrink-0">
                    {isSelected && (
                      <span className="text-xs text-blue-400 flex items-center font-medium">
                        Jump <ArrowRight className="w-3 h-3 ml-1" />
                      </span>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer info */}
        <div className="flex items-center justify-between px-4 py-2.5 bg-nexus-950/80 border-t border-slate-800/80 text-xs text-slate-400">
          <div className="flex items-center space-x-3">
            <span className="flex items-center"><kbd className="px-1.5 py-0.5 bg-slate-800 border border-slate-700 rounded mr-1 font-mono text-[10px]">↑</kbd><kbd className="px-1.5 py-0.5 bg-slate-800 border border-slate-700 rounded mr-1 font-mono text-[10px]">↓</kbd> Navigate</span>
            <span className="flex items-center"><kbd className="px-1.5 py-0.5 bg-slate-800 border border-slate-700 rounded mr-1 font-mono text-[10px]">↵</kbd> Select</span>
          </div>
          <div className="flex items-center space-x-1 text-slate-400">
            <Shield className="w-3 h-3 text-emerald-400 mr-1" />
            <span>Role: <strong className="text-slate-300">{currentUser?.role || 'Admin'}</strong></span>
          </div>
        </div>
      </div>
    </div>
  );
}