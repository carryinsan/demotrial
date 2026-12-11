/**
 * ============================================================================
 * NEXUS ENTERPRISE OS — CLIENT APPLICATION ENGINE (app.js)
 * ============================================================================
 * Production-grade vanilla JS client application implementing state management,
 * RBAC authorization, routing, command palette, chart rendering, drag-and-drop,
 * and comprehensive interactivity across all 11 enterprise modules.
 */

(function () {
    'use strict';

    // --- State & Storage Management ---
    const STORAGE_KEY = 'NEXUS_ENTERPRISE_DB_V1';
    
    const defaultStore = {
        activeRole: 'super_admin',
        theme: 'dark',
        currentModule: 'executive',
        sidebarCollapsed: false,
        globalDateFilter: 'this_month',
        metrics: {
            totalRevenue: 2845000,
            mrr: 198000,
            arr: 2376000,
            netProfit: 812500,
            operatingExpenses: 1240000,
            cac: 310,
            ltv: 5200,
            conversionRate: 5.2,
            employeeProductivity: 95.4,
            projectCompletion: 91.0,
            outstandingInvoices: 118400,
            customerRetention: 97.2,
            businessHealthScore: 94
        },
        customers: [
            { id: 'cust_1', name: 'Acme Corporation', email: 'procurement@acme.com', segment: 'Enterprise', status: 'Active', mrr: 12500, health: 95, created: '2023-01-15' },
            { id: 'cust_2', name: 'Stark Industries', email: 'tony@stark.io', segment: 'Strategic', status: 'Active', mrr: 24000, health: 98, created: '2023-02-10' },
            { id: 'cust_3', name: 'Globex Corporation', email: 'homer@globex.net', segment: 'Mid-Market', status: 'At Risk', mrr: 5400, health: 62, created: '2023-05-22' },
            { id: 'cust_4', name: 'Wayne Enterprises', email: 'lucius@wayne.org', segment: 'Enterprise', status: 'Active', mrr: 18000, health: 91, created: '2023-03-01' },
            { id: 'cust_5', name: 'Cyberdyne Systems', email: 'miles@cyberdyne.com', segment: 'Enterprise', status: 'Active', mrr: 21000, health: 88, created: '2023-07-14' }
        ],
        deals: [
            { id: 'deal_1', title: 'Global Cloud Migration', value: 120000, stage: 'proposal', customer: 'Acme Corporation', probability: 75, owner: 'Marcus Vance' },
            { id: 'deal_2', title: 'Arc Reactor Security Audit', value: 85000, stage: 'negotiation', customer: 'Stark Industries', probability: 90, owner: 'Marcus Vance' },
            { id: 'deal_3', title: 'Supply Chain Analytics Suite', value: 45000, stage: 'qualification', customer: 'Globex Corporation', probability: 40, owner: 'Sarah Jenkins' },
            { id: 'deal_4', title: 'Batcomputer Neural Upgrade', value: 250000, stage: 'closed_won', customer: 'Wayne Enterprises', probability: 100, owner: 'Marcus Vance' }
        ],
        projects: [
            { id: 'proj_1', name: 'Nexus Core v3.0 Upgrade', status: 'in_progress', progress: 68, department: 'Engineering', lead: 'Sarah Jenkins', deadline: '2023-11-30' },
            { id: 'proj_2', name: 'Q4 Enterprise Expansion', status: 'planning', progress: 25, department: 'Sales', lead: 'Marcus Vance', deadline: '2023-12-15' },
            { id: 'proj_3', name: 'Global Compliance & GDPR', status: 'completed', progress: 100, department: 'Legal', lead: 'Elena Rostova', deadline: '2023-10-01' }
        ],
        tasks: [
            { id: 'task_1', title: 'Finalize enterprise SLA contracts', status: 'todo', priority: 'High', assignee: 'Sarah Jenkins', project: 'Nexus Core v3.0 Upgrade', dueDate: '2023-11-10' },
            { id: 'task_2', title: 'Review Q4 regional sales forecasts', status: 'in_progress', priority: 'Urgent', assignee: 'Marcus Vance', project: 'Q4 Enterprise Expansion', dueDate: '2023-11-05' },
            { id: 'task_3', title: 'Perform security penetration testing', status: 'done', priority: 'High', assignee: 'Alex Chen', project: 'Nexus Core v3.0 Upgrade', dueDate: '2023-10-25' },
            { id: 'task_4', title: 'Draft GDPR data processing addendum', status: 'in_progress', priority: 'Medium', assignee: 'Elena Rostova', project: 'Global Compliance & GDPR', dueDate: '2023-11-12' }
        ],
        finances: [
            { id: 'inv_101', type: 'invoice', client: 'Acme Corporation', amount: 12500, status: 'paid', date: '2023-10-01', dueDate: '2023-10-31' },
            { id: 'inv_102', type: 'invoice', client: 'Stark Industries', amount: 24000, status: 'pending', date: '2023-10-05', dueDate: '2023-11-05' },
            { id: 'inv_103', type: 'invoice', client: 'Wayne Enterprises', amount: 18000, status: 'overdue', date: '2023-09-01', dueDate: '2023-10-01' },
            { id: 'exp_201', type: 'expense', category: 'Cloud Infrastructure', amount: 14500, vendor: 'AWS Enterprise', date: '2023-10-10', status: 'approved' },
            { id: 'exp_202', type: 'expense', category: 'Office Lease', amount: 32000, vendor: 'Metro Towers', date: '2023-10-01', status: 'approved' }
        ],
        inventory: [
            { id: 'sku_01', name: 'Nexus Secure Gateway Node X1', sku: 'NX-GW-01', stock: 142, warehouse: 'Primary US-East', reorderThreshold: 30, unitCost: 450 },
            { id: 'sku_02', name: 'Enterprise Neural Switch 48P', sku: 'NX-SW-48', stock: 28, warehouse: 'EU-Central DC', reorderThreshold: 15, unitCost: 1200 },
            { id: 'sku_03', name: 'Quantum Cryptographic HSM', sku: 'NX-HSM-9', stock: 6, warehouse: 'Primary US-East', reorderThreshold: 10, unitCost: 3400 }
        ],
        hr: [
            { id: 'emp_1', name: 'Sarah Jenkins', role: 'VP of Engineering', department: 'Engineering', attendance: 'Present', salary: 165000, status: 'Active' },
            { id: 'emp_2', name: 'Marcus Vance', role: 'Director of Global Sales', department: 'Sales', attendance: 'Present', salary: 150000, status: 'Active' },
            { id: 'emp_3', name: 'Elena Rostova', role: 'General Counsel', department: 'Legal', attendance: 'Remote', salary: 180000, status: 'Active' },
            { id: 'emp_4', name: 'Alex Chen', role: 'Senior Security Architect', department: 'Engineering', attendance: 'Present', salary: 140000, status: 'Active' }
        ],
        tickets: [
            { id: 'tkt_101', subject: 'API Rate Limit Exceeded on US-East Cluster', priority: 'Urgent', status: 'open', assignee: 'Alex Chen', customer: 'Acme Corporation', slaMinutesRemaining: 42 },
            { id: 'tkt_102', subject: 'SSO Integration Timeout with Azure AD', priority: 'High', status: 'in_progress', assignee: 'Sarah Jenkins', customer: 'Stark Industries', slaMinutesRemaining: 180 },
            { id: 'tkt_103', subject: 'Custom Billing Currency Inquiry', priority: 'Medium', status: 'resolved', assignee: 'Marcus Vance', customer: 'Globex Corporation', slaMinutesRemaining: 0 }
        ],
        workflows: [
            { id: 'wf_1', name: 'High-Value Deal Follow-up', trigger: 'Deal Created > $100k', condition: 'Probability > 70%', action: 'Create Urgent Task & Notify Sales VP', status: 'active', executions: 14 },
            { id: 'wf_2', name: 'Overdue Invoice Escalation', trigger: 'Invoice Overdue 30 Days', condition: 'Amount > $10,000', action: 'Flag Customer At-Risk & Notify Finance', status: 'active', executions: 8 }
        ],
        notifications: [
            { id: 'notif_1', title: 'New Enterprise Deal Won', desc: 'Wayne Enterprises closed for $250,000 ARR.', time: '10m ago', read: false, type: 'success' },
            { id: 'notif_2', title: 'SLA Warning: Ticket #101', desc: 'Acme Corp support ticket approaching breach in 42m.', time: '35m ago', read: false, type: 'warning' },
            { id: 'notif_3', title: 'Inventory Reorder Alert', desc: 'Quantum Cryptographic HSM stock (6 units) below threshold.', time: '2h ago', read: true, type: 'info' }
        ],
        auditLogs: [
            { id: 'log_1', timestamp: new Date().toISOString(), user: 'Super Administrator', action: 'SYSTEM_BOOT', details: 'Nexus Enterprise OS core services initialized successfully.' },
            { id: 'log_2', timestamp: new Date().toISOString(), user: 'Marcus Vance', action: 'DEAL_UPDATE', details: 'Moved Global Cloud Migration to proposal stage.' }
        ]
    };

    class NexusStore {
        constructor() {
            this.state = this.loadState();
            this.listeners = [];
        }

        loadState() {
            try {
                const saved = localStorage.getItem(STORAGE_KEY);
                if (saved) {
                    return JSON.parse(saved);
                }
            } catch (e) {
                console.error('Failed to load state from localStorage:', e);
            }
            return JSON.parse(JSON.stringify(defaultStore));
        }

        saveState() {
            try {
                localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
            } catch (e) {
                console.error('Failed to save state to localStorage:', e);
            }
        }

        getState() {
            return this.state;
        }

        dispatch(actionType, payload) {
            switch (actionType) {
                case 'SET_MODULE':
                    this.state.currentModule = payload;
                    break;
                case 'SET_ROLE':
                    this.state.activeRole = payload;
                    break;
                case 'TOGGLE_THEME':
                    this.state.theme = this.state.theme === 'dark' ? 'light' : 'dark';
                    break;
                case 'TOGGLE_SIDEBAR':
                    this.state.sidebarCollapsed = !this.state.sidebarCollapsed;
                    break;
                case 'SET_DATE_FILTER':
                    this.state.globalDateFilter = payload;
                    break;
                case 'ADD_CUSTOMER':
                    this.state.customers.unshift({ id: 'cust_' + Date.now(), ...payload, created: new Date().toISOString().split('T')[0] });
                    this.logAudit('ADD_CUSTOMER', `Added new customer: ${payload.name}`);
                    break;
                case 'UPDATE_DEAL_STAGE':
                    const deal = this.state.deals.find(d => d.id === payload.dealId);
                    if (deal) {
                        deal.stage = payload.newStage;
                        this.logAudit('UPDATE_DEAL_STAGE', `Moved deal "${deal.title}" to stage: ${payload.newStage}`);
                    }
                    break;
                case 'ADD_DEAL':
                    this.state.deals.unshift({ id: 'deal_' + Date.now(), ...payload });
                    this.logAudit('ADD_DEAL', `Created new deal: ${payload.title} ($${payload.value})`);
                    break;
                case 'ADD_TASK':
                    this.state.tasks.unshift({ id: 'task_' + Date.now(), ...payload, status: 'todo' });
                    this.logAudit('ADD_TASK', `Created task: ${payload.title}`);
                    break;
                case 'UPDATE_TASK_STATUS':
                    const task = this.state.tasks.find(t => t.id === payload.taskId);
                    if (task) {
                        task.status = payload.status;
                        this.logAudit('UPDATE_TASK_STATUS', `Updated task "${task.title}" status to ${payload.status}`);
                    }
                    break;
                case 'ADD_INVOICE':
                    this.state.finances.unshift({ id: 'inv_' + Date.now(), type: 'invoice', ...payload });
                    this.state.metrics.outstandingInvoices += Number(payload.amount);
                    this.logAudit('ADD_INVOICE', `Generated invoice for ${payload.client}: $${payload.amount}`);
                    break;
                case 'ADD_TICKET':
                    this.state.tickets.unshift({ id: 'tkt_' + Date.now(), ...payload, status: 'open', slaMinutesRemaining: 120 });
                    this.logAudit('ADD_TICKET', `Opened support ticket: ${payload.subject}`);
                    break;
                case 'MARK_NOTIFICATIONS_READ':
                    this.state.notifications.forEach(n => n.read = true);
                    break;
                case 'RESET_DEMO':
                    this.state = JSON.parse(JSON.stringify(defaultStore));
                    break;
                default:
                    console.warn('Unknown action type:', actionType);
            }
            this.saveState();
            this.notifyListeners();
        }

        logAudit(action, details) {
            const roleLabels = {
                super_admin: 'Super Administrator',
                company_admin: 'Company Admin',
                finance_manager: 'Finance Manager',
                sales_manager: 'Sales Manager',
                project_manager: 'Project Manager',
                hr_manager: 'HR Manager',
                employee: 'Standard Employee'
            };
            this.state.auditLogs.unshift({
                id: 'log_' + Date.now(),
                timestamp: new Date().toISOString(),
                user: roleLabels[this.state.activeRole] || 'System User',
                action,
                details
            });
        }

        subscribe(listener) {
            this.listeners.push(listener);
        }

        notifyListeners() {
            this.listeners.forEach(listener => listener(this.state));
        }
    }

    const store = new NexusStore();

    // --- RBAC Access Control ---
    const RBAC = {
        permissions: {
            super_admin: ['all'],
            company_admin: ['executive', 'crm', 'projects', 'finance', 'inventory', 'hr', 'support', 'bi', 'automation', 'settings'],
            finance_manager: ['executive', 'finance', 'crm', 'bi', 'settings'],
            sales_manager: ['executive', 'crm', 'projects', 'support', 'bi', 'settings'],
            project_manager: ['executive', 'projects', 'support', 'inventory', 'settings'],
            hr_manager: ['executive', 'hr', 'settings'],
            employee: ['executive', 'projects', 'support']
        },
        canAccess(role, moduleKey) {
            const allowed = this.permissions[role] || [];
            return allowed.includes('all') || allowed.includes(moduleKey);
        }
    };

    // --- Toast Notification Engine ---
    function showToast(message, type = 'success') {
        let container = document.getElementById('nexus-toast-container');
        if (!container) {
            container = document.createElement('div');
            container.id = 'nexus-toast-container';
            container.className = 'fixed bottom-5 right-5 z-50 flex flex-col space-y-2 pointer-events-none';
            document.body.appendChild(container);
        }
        const toast = document.createElement('div');
        const bgColors = {
            success: 'bg-emerald-600 border-emerald-500',
            warning: 'bg-amber-600 border-amber-500',
            error: 'bg-rose-600 border-rose-500',
            info: 'bg-nexus-600 border-nexus-500'
        };
        const icons = {
            success: 'fa-circle-check',
            warning: 'fa-triangle-exclamation',
            error: 'fa-circle-xmark',
            info: 'fa-circle-info'
        };
        toast.className = `pointer-events-auto flex items-center space-x-3 px-4 py-3 rounded-xl border text-white shadow-2xl text-xs font-medium animate-fade-in ${bgColors[type] || bgColors.info}`;
        toast.innerHTML = `<i class="fa-solid ${icons[type] || icons.info} text-sm"></i><span>${message}</span>`;
        container.appendChild(toast);
        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transition = 'opacity 0.3s ease';
            setTimeout(() => toast.remove(), 300);
        }, 3500);
    }

    // --- DOM Injection & Layout Rendering ---
    function renderApp(state) {
        // Update Theme
        if (state.theme === 'light') {
            document.documentElement.classList.remove('dark');
            document.documentElement.classList.add('light', 'light-theme');
            const themeIcon = document.getElementById('theme-icon');
            if (themeIcon) themeIcon.className = 'fa-solid fa-sun text-lg';
        } else {
            document.documentElement.classList.add('dark');
            document.documentElement.classList.remove('light', 'light-theme');
            const themeIcon = document.getElementById('theme-icon');
            if (themeIcon) themeIcon.className = 'fa-solid fa-moon text-lg';
        }

        // Update Sidebar Collapse State
        const appContainer = document.getElementById('app-container');
        if (appContainer) {
            if (state.sidebarCollapsed) {
                appContainer.classList.add('sidebar-collapsed');
            } else {
                appContainer.classList.remove('sidebar-collapsed');
            }
        }

        // Update Role selector dropdown value
        const roleSelector = document.getElementById('active-role-selector');
        if (roleSelector && roleSelector.value !== state.activeRole) {
            roleSelector.value = state.activeRole;
        }

        // Update User info avatar & badge
        const roleLabels = {
            super_admin: 'Super Admin',
            company_admin: 'Company Admin',
            finance_manager: 'Finance Manager',
            sales_manager: 'Sales Manager',
            project_manager: 'Project Manager',
            hr_manager: 'HR Manager',
            employee: 'Standard Employee'
        };
        const userNameEl = document.getElementById('current-user-name');
        if (userNameEl) userNameEl.textContent = roleLabels[state.activeRole] || 'User';

        // Update Notification badge count
        const unreadCount = state.notifications.filter(n => !n.read).length;
        const notifBadge = document.getElementById('notification-badge');
        if (notifBadge) {
            notifBadge.textContent = unreadCount;
            notifBadge.style.display = unreadCount > 0 ? 'flex' : 'none';
        }

        // Render Sidebar Active States & RBAC Visibility
        renderSidebarNav(state);

        // Render Main Content Area based on currentModule
        renderMainContent(state);
    }

    function renderSidebarNav(state) {
        const sidebarNav = document.getElementById('sidebar-nav-container');
        if (!sidebarNav) return;

        const modules = [
            { key: 'executive', label: 'Executive Command', icon: 'fa-chart-pie', badge: null },
            { key: 'crm', label: 'CRM & Customers', icon: 'fa-address-book', badge: state.customers.length },
            { key: 'projects', label: 'Project Management', icon: 'fa-diagram-project', badge: state.projects.length },
            { key: 'finance', label: 'Finance & Accounts', icon: 'fa-vault', badge: null },
            { key: 'inventory', label: 'Inventory & Supply', icon: 'fa-boxes-stacked', badge: null },
            { key: 'hr', label: 'Human Resources', icon: 'fa-users-gear', badge: state.hr.length },
            { key: 'support', label: 'Customer Support', icon: 'fa-headset', badge: state.tickets.filter(t => t.status === 'open').length },
            { key: 'bi', label: 'Business Intelligence', icon: 'fa-chart-line', badge: null },
            { key: 'automation', label: 'Automation Studio', icon: 'fa-wand-magic-sparkles', badge: state.workflows.length },
            { key: 'settings', label: 'Settings & Admin', icon: 'fa-gear', badge: null }
        ];

        let html = '';
        modules.forEach(mod => {
            const hasAccess = RBAC.canAccess(state.activeRole, mod.key);
            if (!hasAccess) return; // Hide module if unauthorized

            const isActive = state.currentModule === mod.key;
            html += `
                <button onclick="window.NexusApp.switchModule('${mod.key}')" class="nav-item w-full text-left ${isActive ? 'active' : ''}" title="${mod.label}">
                    <i class="fa-solid ${mod.icon}"></i>
                    <span class="brand-text">${mod.label}</span>
                    ${mod.badge ? `<span class="sidebar-badge">${mod.badge}</span>` : ''}
                </button>
            `;
        });
        sidebarNav.innerHTML = html;
    }

    function renderMainContent(state) {
        const container = document.getElementById('main-content-viewport');
        if (!container) return;

        // Check RBAC
        if (!RBAC.canAccess(state.activeRole, state.currentModule)) {
            container.innerHTML = `
                <div class="flex flex-col items-center justify-center h-full text-center p-8 animate-fade-in">
                    <div class="w-16 h-16 rounded-2xl bg-rose-500/10 text-rose-500 flex items-center justify-center text-3xl mb-4 border border-rose-500/20">
                        <i class="fa-solid fa-lock"></i>
                    </div>
                    <h2 class="text-xl font-bold text-white mb-2">Access Restricted by RBAC Policy</h2>
                    <p class="text-xs text-slate-400 max-w-md mb-6">Your current role (<strong class="text-nexus-400">${state.activeRole}</strong>) does not have authorization to view the <strong>${state.currentModule.toUpperCase()}</strong> module.</p>
                    <button onclick="window.NexusApp.switchModule('executive')" class="bg-nexus-600 hover:bg-nexus-500 text-white text-xs font-semibold px-4 py-2 rounded-lg transition shadow-lg shadow-blue-500/20">Return to Executive Command</button>
                </div>
            `;
            return;
        }

        switch (state.currentModule) {
            case 'executive':
                container.innerHTML = renderExecutiveModule(state);
                initExecutiveCharts(state);
                break;
            case 'crm':
                container.innerHTML = renderCrmModule(state);
                break;
            case 'projects':
                container.innerHTML = renderProjectsModule(state);
                break;
            case 'finance':
                container.innerHTML = renderFinanceModule(state);
                break;
            case 'inventory':
                container.innerHTML = renderInventoryModule(state);
                break;
            case 'hr':
                container.innerHTML = renderHrModule(state);
                break;
            case 'support':
                container.innerHTML = renderSupportModule(state);
                break;
            case 'bi':
                container.innerHTML = renderBiModule(state);
                initBiChart();
                break;
            case 'automation':
                container.innerHTML = renderAutomationModule(state);
                break;
            case 'settings':
                container.innerHTML = renderSettingsModule(state);
                break;
            default:
                container.innerHTML = `<div class="p-8 text-white">Module not found.</div>`;
        }
    }

    // --- MODULE RENDERERS & INTERACTIVE BUILDERS ---

    function renderExecutiveModule(state) {
        const m = state.metrics;
        return `
            <div class="p-6 overflow-y-auto h-full space-y-6 animate-fade-in">
                <!-- Header & Quick Actions -->
                <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                        <h2 class="text-xl font-bold text-white tracking-tight flex items-center space-x-2">
                            <span>Executive Command Center</span>
                            <span class="text-xs font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded-full">Health Score: ${m.businessHealthScore}%</span>
                        </h2>
                        <p class="text-xs text-slate-400">Real-time enterprise intelligence, financial metrics, and operational health.</p>
                    </div>
                    <div class="flex items-center space-x-3">
                        <button onclick="window.NexusApp.openModal('new-customer')" class="bg-nexus-600 hover:bg-nexus-500 text-white text-xs font-semibold px-3.5 py-2 rounded-lg transition flex items-center space-x-2 shadow-lg shadow-blue-500/20">
                            <i class="fa-solid fa-plus text-[10px]"></i><span>Add Customer</span>
                        </button>
                        <button onclick="window.NexusApp.openModal('new-invoice')" class="bg-dark-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-xs font-semibold px-3.5 py-2 rounded-lg transition flex items-center space-x-2">
                            <i class="fa-solid fa-file-invoice-dollar text-[10px]"></i><span>Create Invoice</span>
                        </button>
                    </div>
                </div>

                <!-- Key Metrics Grid -->
                <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div class="glass-panel p-4 rounded-xl border border-slate-800 flex flex-col justify-between">
                        <div class="flex items-center justify-between text-slate-400 text-xs font-medium">
                            <span>Total Company Revenue</span>
                            <i class="fa-solid fa-wallet text-nexus-400"></i>
                        </div>
                        <div class="my-3">
                            <h3 class="text-2xl font-extrabold text-white">$${m.totalRevenue.toLocaleString()}</h3>
                            <span class="text-[11px] text-emerald-400 font-medium flex items-center space-x-1 mt-1">
                                <i class="fa-solid fa-arrow-trend-up"></i><span>+14.2% vs last period</span>
                            </span>
                        </div>
                    </div>
                    <div class="glass-panel p-4 rounded-xl border border-slate-800 flex flex-col justify-between">
                        <div class="flex items-center justify-between text-slate-400 text-xs font-medium">
                            <span>Monthly Recurring Revenue (MRR)</span>
                            <i class="fa-solid fa-repeat text-nexus-cyan"></i>
                        </div>
                        <div class="my-3">
                            <h3 class="text-2xl font-extrabold text-white">$${m.mrr.toLocaleString()}</h3>
                            <span class="text-[11px] text-emerald-400 font-medium flex items-center space-x-1 mt-1">
                                <i class="fa-solid fa-arrow-trend-up"></i><span>+8.4% growth</span>
                            </span>
                        </div>
                    </div>
                    <div class="glass-panel p-4 rounded-xl border border-slate-800 flex flex-col justify-between">
                        <div class="flex items-center justify-between text-slate-400 text-xs font-medium">
                            <span>Net Profit Margin</span>
                            <i class="fa-solid fa-chart-pie text-emerald-400"></i>
                        </div>
                        <div class="my-3">
                            <h3 class="text-2xl font-extrabold text-white">$${m.netProfit.toLocaleString()}</h3>
                            <span class="text-[11px] text-emerald-400 font-medium flex items-center space-x-1 mt-1">
                                <i class="fa-solid fa-arrow-trend-up"></i><span>28.6% profit margin</span>
                            </span>
                        </div>
                    </div>
                    <div class="glass-panel p-4 rounded-xl border border-slate-800 flex flex-col justify-between">
                        <div class="flex items-center justify-between text-slate-400 text-xs font-medium">
                            <span>Customer Lifetime Value (LTV)</span>
                            <i class="fa-solid fa-star text-amber-400"></i>
                        </div>
                        <div class="my-3">
                            <h3 class="text-2xl font-extrabold text-white">$${m.ltv.toLocaleString()}</h3>
                            <span class="text-[11px] text-slate-400 font-medium flex items-center space-x-1 mt-1">
                                <span>CAC: $${m.cac} • Ratio: ${(m.ltv/m.cac).toFixed(1)}x</span>
                            </span>
                        </div>
                    </div>
                </div>

                <!-- Interactive Charts Row -->
                <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div class="lg:col-span-2 glass-panel p-5 rounded-2xl border border-slate-800 flex flex-col">
                        <div class="flex items-center justify-between mb-4">
                            <div>
                                <h3 class="font-bold text-sm text-white">Revenue & ARR Trajectory</h3>
                                <p class="text-xs text-slate-400">Actual vs Projected Annualized Growth</p>
                            </div>
                            <span class="text-xs bg-dark-900 border border-slate-700 px-2 py-1 rounded text-slate-300 font-mono">FY 2023</span>
                        </div>
                        <div class="relative flex-1 min-h-[260px]">
                            <canvas id="execRevenueChart"></canvas>
                        </div>
                    </div>
                    <div class="glass-