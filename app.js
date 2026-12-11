/**
 * NEXUS ENTERPRISE OS — Complete Interactive Frontend Application Logic (app.js)
 * Implements a unified reactive state store, persistent storage layer with initial seed data,
 * robust role-based access control (RBAC), fully interactive modules A through K,
 * dynamic charting with Chart.js, command palette, notifications, modals, and toast alerts.
 */

(function () {
    'use strict';

    // ==========================================
    // 1. INITIAL SEED DATA & STATE STORE
    // ==========================================
    const DEFAULT_STATE = {
        currentUser: {
            id: 'EMP-101',
            name: 'Victoria Sterling',
            email: 'victoria@nexusos.internal',
            role: 'Super Administrator',
            roleKey: 'super_admin',
            department: 'Executive',
            avatar: 'VS',
            workspace: 'Global Operations'
        },
        theme: 'dark',
        sidebarCollapsed: false,
        currentModule: 'executive', // executive, crm, projects, finance, inventory, hr, support, bi, automation, notifications, settings
        commandPaletteOpen: false,
        notificationDrawerOpen: false,
        activeModal: null, // { type, data }
        toastContainer: [],
        notifications: [
            { id: 'notif-1', title: 'High-Value Deal Closed', message: 'Apex Financial Services closed for $300,000.', time: '10 mins ago', read: false, type: 'success' },
            { id: 'notif-2', title: 'Overdue Invoice Alert', message: 'Invoice INV-2025-003 is 15 days overdue ($250,000).', time: '1 hour ago', read: false, type: 'danger' },
            { id: 'notif-3', title: 'Server Node Low Stock', message: 'SKU-004 stock reached reorder threshold (8 units left).', time: '3 hours ago', read: true, type: 'warning' },
            { id: 'notif-4', title: 'New Employee Onboarded', message: 'Sarah Jenkins completed compliance training.', time: 'Yesterday', read: true, type: 'info' }
        ],
        metrics: {
            totalRevenue: 14250000,
            mrr: 1250000,
            arr: 15000000,
            netProfit: 4200000,
            operatingExpenses: 2800000,
            cac: 450,
            ltv: 12500,
            conversionRate: 6.8,
            employeeProductivity: 94.5,
            projectCompletion: 88.2,
            outstandingInvoices: 685000,
            customerRetention: 96.4,
            businessHealthScore: 92.8
        },
        customers: [
            { id: 'cust-1', name: 'Acme Corporation', email: 'procurement@acme.com', company: 'Acme Corp', status: 'Enterprise', tier: 'Tier 1', value: 120000, region: 'North America', lastContact: '2025-02-18' },
            { id: 'cust-2', name: 'Global Logistics Ltd', email: 'ops@globallogistics.io', company: 'Global Logistics', status: 'Active', tier: 'Tier 2', value: 85000, region: 'Europe', lastContact: '2025-02-19' },
            { id: 'cust-3', name: 'Apex Financial Services', email: 'it@apexfin.com', company: 'Apex Fin', status: 'Enterprise', tier: 'Tier 1', value: 250000, region: 'North America', lastContact: '2025-02-20' },
            { id: 'cust-4', name: 'Stellar Tech Solutions', email: 'hello@stellartech.io', company: 'Stellar Tech', status: 'Prospect', tier: 'Tier 3', value: 45000, region: 'Asia-Pacific', lastContact: '2025-02-15' },
            { id: 'cust-5', name: 'Vanguard Health Group', email: 'admin@vanguardhealth.org', company: 'Vanguard Health', status: 'Active', tier: 'Tier 2', value: 110000, region: 'Europe', lastContact: '2025-02-17' }
        ],
        deals: [
            { id: 'deal-1', title: 'Enterprise Cloud Migration', customer: 'Acme Corporation', value: 150000, stage: 'Proposal', probability: 75, owner: 'Sarah Jenkins', closingDate: '2025-03-31' },
            { id: 'deal-2', title: 'Global Supply Chain Suite', customer: 'Global Logistics Ltd', value: 95000, stage: 'Negotiation', probability: 90, owner: 'Alex Rivera', closingDate: '2025-03-15' },
            { id: 'deal-3', title: 'Core Security Infrastructure', customer: 'Apex Financial Services', value: 300000, stage: 'Closed Won', probability: 100, owner: 'Marcus Vance', closingDate: '2025-02-10' },
            { id: 'deal-4', title: 'AI Analytics Expansion', customer: 'Stellar Tech Solutions', value: 60000, stage: 'Qualified', probability: 40, owner: 'Elena Rostova', closingDate: '2025-04-30' }
        ],
        projects: [
            { id: 'proj-1', name: 'Nexus Core V4 Upgrade', workspace: 'Engineering', status: 'In Progress', progress: 78, dueDate: '2025-03-30', lead: 'David Kim', priority: 'High' },
            { id: 'proj-2', name: 'Q1 Global Sales Expansion', workspace: 'Sales', status: 'In Progress', progress: 65, dueDate: '2025-03-15', lead: 'Sarah Jenkins', priority: 'Critical' },
            { id: 'proj-3', name: 'SOC2 Type II Compliance Audit', workspace: 'Security', status: 'Review', progress: 92, dueDate: '2025-02-28', lead: 'Rachel Green', priority: 'Critical' },
            { id: 'proj-4', name: 'Automated Billing Pipeline', workspace: 'Finance', status: 'Planning', progress: 25, dueDate: '2025-04-15', lead: 'Thomas Wright', priority: 'Medium' }
        ],
        tasks: [
            { id: 'task-1', title: 'Migrate PostgreSQL cluster to AWS Aurora', project: 'Nexus Core V4 Upgrade', status: 'In Progress', priority: 'High', assignee: 'David Kim', dueDate: '2025-03-05' },
            { id: 'task-2', title: 'Finalize enterprise contract terms with Acme', project: 'Q1 Global Sales Expansion', status: 'Review', priority: 'Critical', assignee: 'Sarah Jenkins', dueDate: '2025-02-25' },
            { id: 'task-3', title: 'Collect penetration testing audit logs', project: 'SOC2 Type II Compliance Audit', status: 'Done', priority: 'High', assignee: 'Rachel Green', dueDate: '2025-02-20' },
            { id: 'task-4', title: 'Configure multi-currency Stripe webhook listeners', project: 'Automated Billing Pipeline', status: 'To Do', priority: 'Medium', assignee: 'Thomas Wright', dueDate: '2025-03-10' }
        ],
        invoices: [
            { id: 'INV-2025-001', customer: 'Acme Corporation', amount: 125000, status: 'Paid', issueDate: '2025-01-10', dueDate: '2025-02-10' },
            { id: 'INV-2025-002', customer: 'Global Logistics Ltd', amount: 85000, status: 'Pending', issueDate: '2025-02-01', dueDate: '2025-03-01' },
            { id: 'INV-2025-003', customer: 'Apex Financial Services', amount: 250000, status: 'Overdue', issueDate: '2025-01-05', dueDate: '2025-02-05' },
            { id: 'INV-2025-004', customer: 'Vanguard Health Group', amount: 110000, status: 'Paid', issueDate: '2025-02-10', dueDate: '2025-03-10' }
        ],
        inventory: [
            { id: 'SKU-001', name: 'Enterprise Gateway Appliance X100', category: 'Hardware', stock: 42, warehouse: 'US-East DC', reorderLevel: 15, unitPrice: 2499 },
            { id: 'SKU-002', name: 'Secure VPN Hardware Token (10-pack)', category: 'Hardware', stock: 185, warehouse: 'EU-Central DC', reorderLevel: 50, unitPrice: 499 },
            { id: 'SKU-003', name: 'Nexus Cloud Enterprise Server Node', category: 'Cloud Infrastructure', stock: 12, warehouse: 'AP-South DC', reorderLevel: 10, unitPrice: 5999 },
            { id: 'SKU-004', name: 'Biometric Access Control Terminal', category: 'Security', stock: 8, warehouse: 'US-West DC', reorderLevel: 12, unitPrice: 1299 }
        ],
        employees: [
            { id: 'EMP-101', name: 'Victoria Sterling', role: 'Chief Executive Officer', department: 'Executive', email: 'victoria@nexusos.internal', status: 'Active', salary: 320000 },
            { id: 'EMP-102', name: 'Sarah Jenkins', role: 'VP of Global Sales', department: 'Sales', email: 'sarah.j@nexusos.internal', status: 'Active', salary: 210000 },
            { id: 'EMP-103', name: 'David Kim', role: 'Principal Architect', department: 'Engineering', email: 'david.k@nexusos.internal', status: 'Active', salary: 195000 },
            { id: 'EMP-104', name: 'Thomas Wright', role: 'Director of Finance', department: 'Finance', email: 'thomas.w@nexusos.internal', status: 'Active', salary: 185000 },
            { id: 'EMP-105', name: 'Rachel Green', role: 'Head of People & HR', department: 'HR', email: 'rachel.g@nexusos.internal', status: 'Active', salary: 160000 }
        ],
        tickets: [
            { id: 'TICK-901', subject: 'SSO SAML Integration timeout error', customer: 'Apex Financial Services', priority: 'High', status: 'Open', assignee: 'David Kim', category: 'Authentication' },
            { id: 'TICK-902', subject: 'Custom report export CSV formatting issue', customer: 'Global Logistics Ltd', priority: 'Medium', status: 'In Progress', assignee: 'Elena Rostova', category: 'Reporting' },
            { id: 'TICK-903', subject: 'API Rate limit adjustment request', customer: 'Acme Corporation', priority: 'Low', status: 'Resolved', assignee: 'Marcus Vance', category: 'API / Webhooks' }
        ],
        workflows: [
            { id: 'wf-1', name: 'High-Value Enterprise Deal Alert', trigger: 'Deal Created > $100k', condition: 'Value >= 100000', action: 'Notify Executives & Assign Priority', status: 'Active', executions: 42 },
            { id: 'wf-2', name: 'Overdue Invoice Escalation', trigger: 'Invoice Overdue > 30 Days', condition: 'DaysOverdue >= 30', action: 'Create High Priority Finance Task & Lock Account Notice', status: 'Active', executions: 12 },
            { id: 'wf-3', name: 'Low Stock Automated Reorder', trigger: 'Inventory Stock < Reorder Level', condition: 'Stock <= ReorderThreshold', action: 'Generate Purchase Order for Supplier', status: 'Paused', executions: 7 }
        ]
    };

    class Store {
        constructor() {
            const saved = localStorage.getItem('nexus_os_state_v4');
            this.state = saved ? JSON.parse(saved) : DEFAULT_STATE;
            this.listeners = [];
        }

        getState() {
            return this.state;
        }

        dispatch(action) {
            console.log('[Nexus Action]', action.type, action);
            switch (action.type) {
                case 'SET_MODULE':
                    this.state.currentModule = action.payload;
                    break;
                case 'TOGGLE_SIDEBAR':
                    this.state.sidebarCollapsed = !this.state.sidebarCollapsed;
                    break;
                case 'SET_THEME':
                    this.state.theme = action.payload;
                    document.documentElement.setAttribute('data-theme', action.payload);
                    if (action.payload === 'dark') {
                        document.documentElement.classList.add('dark');
                    } else {
                        document.documentElement.classList.remove('dark');
                    }
                    break;
                case 'TOGGLE_COMMAND_PALETTE':
                    this.state.commandPaletteOpen = action.payload !== undefined ? action.payload : !this.state.commandPaletteOpen;
                    break;
                case 'TOGGLE_NOTIFICATION_DRAWER':
                    this.state.notificationDrawerOpen = action.payload !== undefined ? action.payload : !this.state.notificationDrawerOpen;
                    break;
                case 'SET_MODAL':
                    this.state.activeModal = action.payload;
                    break;
                case 'ADD_TOAST':
                    const toast = { id: 'toast-' + Date.now(), ...action.payload };
                    this.state.toastContainer.push(toast);
                    setTimeout(() => {
                        this.removeToast(toast.id);
                    }, 4000);
                    break;
                case 'REMOVE_TOAST':
                    this.state.toastContainer = this.state.toastContainer.filter(t => t.id !== action.payload);
                    break;
                case 'MARK_ALL_NOTIFICATIONS_READ':
                    this.state.notifications.forEach(n => n.read = true);
                    break;
                case 'ADD_CUSTOMER':
                    this.state.customers.unshift(action.payload);
                    break;
                case 'UPDATE_CUSTOMER':
                    this.state.customers = this.state.customers.map(c => c.id === action.payload.id ? action.payload : c);
                    break;
                case 'DELETE_CUSTOMER':
                    this.state.customers = this.state.customers.filter(c => c.id !== action.payload);
                    break;
                case 'ADD_DEAL':
                    this.state.deals.unshift(action.payload);
                    break;
                case 'UPDATE_DEAL_STAGE':
                    this.state.deals = this.state.deals.map(d => d.id === action.payload.id ? { ...d, stage: action.payload.stage } : d);
                    break;
                case 'DELETE_DEAL':
                    this.state.deals = this.state.deals.filter(d => d.id !== action.payload);
                    break;
                case 'ADD_PROJECT':
                    this.state.projects.unshift(action.payload);
                    break;
                case 'UPDATE_PROJECT':
                    this.state.projects = this.state.projects.map(p => p.id === action.payload.id ? action.payload : p);
                    break;
                case 'ADD_TASK':
                    this.state.tasks.unshift(action.payload);
                    break;
                case 'UPDATE_TASK_STATUS':
                    this.state.tasks = this.state.tasks.map(t => t.id === action.payload.id ? { ...t, status: action.payload.status } : t);
                    break;
                case 'ADD_INVOICE':
                    this.state.invoices.unshift(action.payload);
                    break;
                case 'UPDATE_INVOICE_STATUS':
                    this.state.invoices = this.state.invoices.map(inv => inv.id === action.payload.id ? { ...inv, status: action.payload.status } : inv);
                    break;
                case 'ADD_INVENTORY':
                    this.state.inventory.unshift(action.payload);
                    break;
                case 'UPDATE_STOCK':
                    this.state.inventory = this.state.inventory.map(item => item.id === action.payload.id ? { ...item, stock: action.payload.stock } : item);
                    break;
                case 'ADD_EMPLOYEE':
                    this.state.employees.unshift(action.payload);
                    break;
                case 'ADD_TICKET':
                    this.state.tickets.unshift(action.payload);
                    break;
                case 'UPDATE_TICKET_STATUS':
                    this.state.tickets = this.state.tickets.map(t => t.id === action.payload.id ? { ...t, status: action.payload.status } : t);
                    break;
                case 'ADD_WORKFLOW':
                    this.state.workflows.unshift(action.payload);
                    break;
                case 'TOGGLE_WORKFLOW':
                    this.state.workflows = this.state.workflows.map(w => w.id === action.payload ? { ...w, status: w.status === 'Active' ? 'Paused' : 'Active' } : w);
                    break;
                case 'SET_USER_ROLE':
                    this.state.currentUser = { ...this.state.currentUser, ...action.payload };
                    break;
                default:
                    console.warn('Unknown action type:', action.type);
            }
            this.persist();
            this.notify();
        }

        removeToast(id) {
            this.state.toastContainer = this.state.toastContainer.filter(t => t.id !== id);
            this.notify();
        }

        persist() {
            try {
                localStorage.setItem('nexus_os_state_v4', JSON.stringify(this.state));
            } catch (e) {
                console.error('Failed to persist state:', e);
            }
        }

        subscribe(listener) {
            this.listeners.push(listener);
            return () => {
                this.listeners = this.listeners.filter(l => l !== listener);
            };
        }

        notify() {
            this.listeners.forEach(l => l(this.state));
        }
    }

    const store = new Store();
    window.NexusStore = store; // Expose for debugging

    document.addEventListener('DOMContentLoaded', () => {
        renderApp();
    });

    // ==========================================
    // 2. RBAC PERMISSION ENGINE
    // ==========================================
    const ROLES = {
        super_admin: { name: 'Super Administrator', level: 100, modules: ['executive', 'crm', 'projects', 'finance', 'inventory', 'hr', 'support', 'bi', 'automation', 'notifications', 'settings'] },
        company_admin: { name: 'Company Administrator', level: 90, modules: ['executive', 'crm', 'projects', 'finance', 'inventory', 'hr', 'support', 'bi', 'automation', 'notifications', 'settings'] },
        finance_manager: { name: 'Finance Manager', level: 70, modules: ['executive', 'crm', 'finance', 'bi', 'notifications'] },
        sales_manager: { name: 'Sales Manager', level: 70, modules: ['executive', 'crm', 'projects', 'bi', 'notifications'] },
        project_manager: { name: 'Project Manager', level: 60, modules: ['executive', 'projects', 'support', 'notifications'] },
        hr_manager: { name: 'HR Manager', level: 60, modules: ['executive', 'hr', 'notifications'] },
        employee: { name: 'Employee', level: 30, modules: ['projects', 'support', 'notifications'] }
    };

    function hasPermission(moduleKey) {
        const roleKey = store.getState().currentUser.roleKey || 'super_admin';
        const roleConfig = ROLES[roleKey] || ROLES.super_admin;
        return roleConfig.modules.includes(moduleKey);
    }

    // ==========================================
    // 3. APP SHELL LAYOUT RENDERING
    // ==========================================
    function renderApp() {
        const state = store.getState();
        const root = document.getElementById('app-root');
        if (!root) return;

        if (state.sidebarCollapsed) {
            root.classList.add('sidebar-collapsed');
        } else {
            root.classList.remove('sidebar-collapsed');
        }

        root.innerHTML = `
            <!-- SIDEBAR NAVIGATION -->
            <aside id="sidebar-nav">
                <div class="sidebar-header">
                    <div class="brand-logo">
                        <div class="brand-icon">N</div>
                        <div>
                            <div class="brand-title">NEXUS OS</div>
                            <div class="brand-subtitle">Enterprise Intelligence</div>
                        </div>
                    </div>
                    <button id="sidebar-toggle-btn" class="text-gray-400 hover:text-white transition-colors" title="Toggle Sidebar">
                        <i data-lucide="${state.sidebarCollapsed ? 'chevron-right' : 'chevron-left'}" class="w-5 h-5"></i>
                    </button>
                </div>

                <div class="sidebar-workspace">
                    <div class="workspace-selector" id="workspace-selector-btn">
                        <div class="workspace-info">
                            <div class="workspace-avatar">GO</div>
                            <div>
                                <div class="text-xs font-semibold text-gray-200">Global Operations</div>
                                <div class="text-[10px] text-gray-400">Enterprise Edition</div>
                            </div>
                        </div>
                        <i data-lucide="chevrons-up-down" class="w-4 h-4 text-gray-400"></i>
                    </div>
                </div>

                <div class="sidebar-content">
                    <div class="nav-section">
                        <div class="nav-section-title">Core Operations</div>
                        ${renderNavItem('executive', 'Executive Command', 'layout-dashboard')}
                        ${renderNavItem('crm', 'CRM & Intelligence', 'users')}
                        ${renderNavItem('projects', 'Project Management', 'kanban')}
                        ${renderNavItem('finance', 'Finance & Accounting', 'wallet')}
                    </div>

                    <div class="nav-section">
                        <div class="nav-section-title">Supply & Talent</div>
                        ${renderNavItem('inventory', 'Inventory & Supply', 'package')}
                        ${renderNavItem('hr', 'Human Resources', 'user-check')}
                        ${renderNavItem('support', 'Customer Support', 'headphones')}
                    </div>

                    <div class="nav-section">
                        <div class="nav-section-title">Intelligence & Config</div>
                        ${renderNavItem('bi', 'Business Intelligence', 'bar-chart-3')}
                        ${renderNavItem('automation', 'Automation Studio', 'cpu')}
                        ${renderNavItem('settings', 'Admin & Settings', 'settings')}
                    </div>
                </div>

                <div class="sidebar-footer">
                    <div class="user-profile-widget" id="user-profile-widget-btn">
                        <div class="user-avatar">${state.currentUser.avatar}</div>
                        <div class="overflow-hidden flex-1">
                            <div class="text-xs font-semibold text-gray-200 truncate">${state.currentUser.name}</div>
                            <div class="text-[10px] text-gray-400 truncate">${state.currentUser.role}</div>
                        </div>
                        <i data-lucide="more-vertical" class="w-4 h-4 text-gray-400"></i>
                    </div>
                </div>
            </aside>

            <!-- MAIN CONTENT WRAPPER -->
            <main class="flex-1 flex flex-col h-screen overflow-hidden bg-navy-950">
                <!-- TOP HEADER -->
                <header class="h-16 border-b border-navy-800 bg-navy-900/80 backdrop-blur-md px-6 flex items-center justify-between z-30">
                    <div class="flex items-center space-x-4">
                        <div class="flex items-center space-x-2 text-xs text-gray-400 font-medium">
                            <span>Nexus OS</span>
                            <i data-lucide="chevron-right" class="w-3.5 h-3.5"></i>
                            <span class="text-electric-light capitalize font-semibold">${state.currentModule}</span>
                        </div>
                    </div>

                    <div class="flex items-center space-x-3">
                        <!-- Command Palette Trigger -->
                        <button id="topbar-cmd-btn" class="flex items-center space-x-2 bg-navy-800 hover:bg-navy-750 text-gray-300 px-3 py-1.5 rounded-lg border border-navy-700 text-xs transition-colors">
                            <i data-lucide="search" class="w-3.5 h-3.5 text-gray-400"></i>
                            <span>Quick Search & Actions...</span>
                            <kbd class="bg-navy-900 px-1.5 py-0.5 rounded text-[10px] text-gray-400 font-mono">⌘K</kbd>
                        </button>

                        <!-- Theme Toggle -->
                        <button id="topbar-theme-btn" class="p-2 text-gray-400 hover:text-white hover:bg-navy-800 rounded-lg transition-colors" title="Toggle Theme">
                            <i data-lucide="${state.theme === 'dark' ? 'sun' : 'moon'}" class="w-4 h-4"></i>
                        </button>

                        <!-- Notification Bell -->
                        <button id="topbar-notif-btn" class="relative p-2 text-gray-400 hover:text-white hover:bg-navy-800 rounded-lg transition-colors" title="Notifications">
                            <i data-lucide="bell" class="w-4 h-4"></i>
                            ${state.notifications.some(n => !n.read) ? '<span class="absolute top-1.5 right-1.5 w-2 h-2 bg-electric rounded-full"></span>' : ''}
                        </button>

                        <!-- User Avatar Quick Menu -->
                        <div class="flex items-center space-x-2 pl-2 border-l border-navy-800">
                            <div class="w-8 h-8 rounded-full bg-electric text-white font-bold flex items-center justify-center text-xs shadow-md">
                                ${state.currentUser.avatar}
                            </div>
                        </div>
                    </div>
                </header>

                <!-- MODULE VIEW CONTAINER -->
                <div id="module-container" class="flex-1 overflow-y-auto p-8 bg-navy-950">
                    ${renderActiveModuleContent(state)}
                </div>
            </main>
        `;

        renderNotificationDrawerContent();
        renderToastContainer();
        lucide.createIcons();
        attachEventListeners();
    }

    function renderNavItem(key, label, icon) {
        const state = store.getState();
        const active = state.currentModule === key;
        const permitted = hasPermission(key);

        if (!permitted) {
            return `
                <div class="nav-item opacity-40 cursor-not-allowed" title="Restricted by Role Security">
                    <i data-lucide="${icon}"></i>
                    <span class="nav-item-label">${label}</span>
                    <i data-lucide="lock" class="w-3 h-3 ml-auto text-gray-500"></i>
                </div>
            `;
        }

        return `
            <button class="nav-item w-full text-left ${active ? 'active' : ''}" data-module="${key}">
                <i data-lucide="${icon}"></i>
                <span class="nav-item-label">${label}</span>
            </button>
        `;
    }

    // ==========================================
    // 4. MODULE RENDERERS (A through K)
    // ==========================================
    function renderActiveModuleContent(state) {
        if (!hasPermission(state.currentModule)) {
            return `
                <div class="flex flex-col items-center justify-center h-96 text-center">
                    <div class="w-16 h-16 bg-danger/10 text-danger rounded-full flex items-center justify-center mb-4">
                        <i data-lucide="shield-alert" class="w-8 h-8"></i>
                    </div>
                    <h2 class="text-xl font-bold text-gray-100 mb-2">Access Restricted</h2>
                    <p class="text-gray-400 max-w-md mb-6">Your current role (${state.currentUser.role}) does not have security permissions to view the <strong>${state.currentModule.toUpperCase()}</strong> module.</p>
                    <button onclick="NexusStore.dispatch({type:'SET_MODULE', payload:'executive'})" class="bg-electric hover:bg-electric-hover text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors">
                        Return to Executive Command
                    </button>
                </div>
            `;
        }

        switch (state.currentModule) {
            case 'executive': return renderExecutiveModule(state);
            case 'crm': return renderCRMModule(state);
            case 'projects': return renderProjectsModule(state);
            case 'finance': return renderFinanceModule(state);
            case 'inventory': return renderInventoryModule(state);
            case 'hr': return renderHRModule(state);
            case 'support': return renderSupportModule(state);
            case 'bi': return renderBIModule(state);
            case 'automation': return renderAutomationModule(state);
            case 'settings': return renderSettingsModule(state);
            default: return `<div class="text-gray-400">Module under construction.</div>`;
        }
    }

    // --- MODULE A: EXECUTIVE COMMAND CENTER ---
    function renderExecutiveModule(state) {
        const m = state.metrics;
        return `
            <div class="space-y-6">
                <div class="flex items-center justify-between">
                    <div>
                        <h1 class="text-2xl font-bold text-gray-100 tracking-tight">Executive Command Center</h1>
                        <p class="text-sm text-gray-400">Real-time enterprise intelligence & financial metrics overview.</p>
                    </div>
                    <div class="flex items-center space-x-3">
                        <button onclick="NexusStore.dispatch({type:'SET_MODAL', payload:{type:'export_report'}})" class="bg-navy-800 hover:bg-navy-750 text-gray-200 px-4 py-2 rounded-lg text-xs font-semibold border border-navy-700 flex items-center space-x-2 transition-colors">
                            <i data-lucide="download" class="w-4 h-4"></i>
                            <span>Export Report</span>
                        </button>
                        <button onclick="NexusStore.dispatch({type:'SET_MODAL', payload:{type:'new_deal'}})" class="bg-electric hover:bg-electric-hover text-white px-4 py-2 rounded-lg text-xs font-semibold flex items-center space-x-2 transition-colors shadow-lg shadow-electric/20">
                            <i data-lucide="plus" class="w-4 h-4"></i>
                            <span>New Strategic Action</span>
                        </button>
                    </div>
                </div>

                <!-- Metrics Grid -->
                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    ${metricCard('Total Company Revenue', '$' + m.totalRevenue.toLocaleString(), '+14.2% YoY', 'trending-up', 'text-emerald-400')}
                    ${metricCard('Monthly Recurring Revenue (MR