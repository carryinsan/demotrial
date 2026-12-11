/**
 * src/utils/engine.js
 * NEXUS Enterprise OS — Central Utilities, RBAC Guards, Workflow Engine & Demo Seeder
 */

// --- Initial Comprehensive Demo Dataset ---
export const INITIAL_STATE = {
  currentUser: {
    id: 'usr_1',
    name: 'Alexander Vance',
    email: 'alexander.vance@nexus-enterprise.io',
    role: 'Super Administrator',
    department: 'Executive Office',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    permissions: ['all']
  },
  settings: {
    theme: 'dark',
    companyName: 'Nexus Global Technologies Inc.',
    currency: 'USD',
    taxRate: 18,
    fiscalYearStart: 'January',
    notificationsEnabled: true,
  },
  metrics: {
    totalRevenue: 24850000,
    mrr: 1840000,
    arr: 22080000,
    netProfit: 6200000,
    operatingExpenses: 12400000,
    cac: 420,
    ltv: 8500,
    conversionRate: 24.6,
    employeeProductivity: 94.2,
    projectCompletionRate: 88.5,
    outstandingInvoices: 342000,
    customerRetention: 96.8,
    businessHealthScore: 94
  },
  customers: [
    { id: 'cust_1', name: 'Acme Corporation', contact: 'Jane Doe', email: 'jane@acme.com', phone: '+1 (555) 234-5678', status: 'Enterprise', segment: 'Tier 1', ltv: '$45,000', value: 45000, created: '2023-01-15' },
    { id: 'cust_2', name: 'Stellar Dynamics', contact: 'Marcus Wright', email: 'm.wright@stellardyn.io', phone: '+1 (555) 876-5432', status: 'Strategic', segment: 'Tier 1', ltv: '$92,000', value: 92000, created: '2023-03-22' },
    { id: 'cust_3', name: 'Apex Logistics', contact: 'Sarah Jenkins', email: 's.jenkins@apexlog.com', phone: '+1 (555) 432-1098', status: 'Active', segment: 'Tier 2', ltv: '$28,000', value: 28000, created: '2023-06-10' },
    { id: 'cust_4', name: 'Vanguard Bio', contact: 'Dr. Robert Chen', email: 'rchen@vanguardbio.org', phone: '+1 (555) 678-9012', status: 'Active', segment: 'Tier 2', ltv: '$34,000', value: 34000, created: '2023-08-04' },
    { id: 'cust_5', name: 'OmniCorp Global', contact: 'Elena Rostova', email: 'elena@omnicorp.net', phone: '+1 (555) 345-6789', status: 'Enterprise', segment: 'Tier 1', ltv: '$120,000', value: 120000, created: '2022-11-19' }
  ],
  deals: [
    { id: 'deal_1', title: 'Global Cloud Migration', customer: 'Acme Corporation', value: 125000, stage: 'proposal', probability: 75, owner: 'Alexander Vance' },
    { id: 'deal_2', title: 'AI Automation Suite', customer: 'Stellar Dynamics', value: 240000, stage: 'negotiation', probability: 90, owner: 'Sarah Jenkins' },
    { id: 'deal_3', title: 'Enterprise Security Audit', customer: 'Apex Logistics', value: 45000, stage: 'qualification', probability: 40, owner: 'Marcus Wright' },
    { id: 'deal_4', title: 'Genomics Data Pipeline', customer: 'Vanguard Bio', value: 180000, stage: 'closed-won', probability: 100, owner: 'Dr. Robert Chen' },
    { id: 'deal_5', title: 'ERP Integration Phase 2', customer: 'OmniCorp Global', value: 310000, stage: 'discovery', probability: 20, owner: 'Elena Rostova' }
  ],
  projects: [
    { id: 'proj_1', name: 'Nexus OS v4.0 Release', workspace: 'Core Engineering', progress: 78, status: 'In Progress', deadline: '2025-06-30', lead: 'Alexander Vance' },
    { id: 'proj_2', name: 'Global Compliance Audit SOC2', workspace: 'Legal & Security', progress: 92, status: 'Review', deadline: '2025-04-15', lead: 'Sarah Jenkins' },
    { id: 'proj_3', name: 'Automated Billing Pipeline', workspace: 'Finance', progress: 45, status: 'In Progress', deadline: '2025-05-20', lead: 'Marcus Wright' },
    { id: 'proj_4', name: 'Q2 Marketing Growth Sprint', workspace: 'Growth', progress: 60, status: 'In Progress', deadline: '2025-05-01', lead: 'Elena Rostova' }
  ],
  tasks: [
    { id: 'task_1', title: 'Refactor state persistence engine', project: 'Nexus OS v4.0 Release', status: 'todo', priority: 'High', assignee: 'Alexander Vance', dueDate: '2025-04-01' },
    { id: 'task_2', title: 'Implement RBAC middleware guards', project: 'Nexus OS v4.0 Release', status: 'in-progress', priority: 'Urgent', assignee: 'Sarah Jenkins', dueDate: '2025-03-28' },
    { id: 'task_3', title: 'Verify SOC2 control mappings', project: 'Global Compliance Audit SOC2', status: 'review', priority: 'Medium', assignee: 'Marcus Wright', dueDate: '2025-04-10' },
    { id: 'task_4', title: 'Connect Stripe webhook handler', project: 'Automated Billing Pipeline', status: 'done', priority: 'High', assignee: 'Elena Rostova', dueDate: '2025-03-15' }
  ],
  invoices: [
    { id: 'INV-2025-001', customer: 'Acme Corporation', amount: 45000, status: 'Paid', date: '2025-03-01', dueDate: '2025-03-31' },
    { id: 'INV-2025-002', customer: 'Stellar Dynamics', amount: 92000, status: 'Pending', date: '2025-03-10', dueDate: '2025-04-10' },
    { id: 'INV-2025-003', customer: 'Apex Logistics', amount: 28000, status: 'Overdue', date: '2025-02-01', dueDate: '2025-03-01' },
    { id: 'INV-2025-004', customer: 'OmniCorp Global', amount: 120000, status: 'Paid', date: '2025-02-15', dueDate: '2025-03-15' }
  ],
  inventory: [
    { id: 'SKU-001', name: 'Nexus Secure Gateway Node v2', category: 'Hardware', stock: 142, warehouse: 'North America DC', price: 1200, status: 'In Stock' },
    { id: 'SKU-002', name: 'Enterprise AI Accelerator Blade', category: 'Hardware', stock: 18, warehouse: 'European Hub', price: 4500, status: 'Low Stock' },
    { id: 'SKU-003', name: 'Encrypted Enterprise Router', category: 'Hardware', stock: 85, warehouse: 'APAC Logistics Center', price: 850, status: 'In Stock' },
    { id: 'SKU-004', name: 'Quantum Key Distribution Box', category: 'Hardware', stock: 4, warehouse: 'North America DC', price: 12500, status: 'Critical' }
  ],
  employees: [
    { id: 'emp_1', name: 'Alexander Vance', department: 'Executive', role: 'Super Administrator', email: 'alexander@nexus.io', status: 'Active', performance: 98 },
    { id: 'emp_2', name: 'Sarah Jenkins', department: 'Sales', role: 'Sales Manager', email: 'sarah@nexus.io', status: 'Active', performance: 94 },
    { id: 'emp_3', name: 'Marcus Wright', department: 'Engineering', role: 'Project Manager', email: 'marcus@nexus.io', status: 'Active', performance: 91 },
    { id: 'emp_4', name: 'Elena Rostova', department: 'Finance', role: 'Finance Manager', email: 'elena@nexus.io', status: 'Active', performance: 96 },
    { id: 'emp_5', name: 'Dr. Robert Chen', department: 'HR', role: 'HR Manager', email: 'robert@nexus.io', status: 'Active', performance: 92 }
  ],
  tickets: [
    { id: 'TICK-101', subject: 'API Rate limit exceeded on US-East cluster', customer: 'Acme Corporation', priority: 'Urgent', status: 'Open', category: 'Infrastructure', assignee: 'Marcus Wright', sla: '2h remaining' },
    { id: 'TICK-102', subject: 'Single Sign-On SAML configuration assistance', customer: 'Stellar Dynamics', priority: 'Medium', status: 'In Progress', category: 'Authentication', assignee: 'Alexander Vance', sla: '14h remaining' },
    { id: 'TICK-103', subject: 'Invoice discrepancy for Q1 reconciliation', customer: 'Apex Logistics', priority: 'High', status: 'Resolved', category: 'Billing', assignee: 'Elena Rostova', sla: 'Completed' }
  ],
  workflows: [
    {
      id: 'wf_1',
      name: 'High-Value Overdue Invoice Escalation',
      trigger: 'Invoice becomes overdue',
      condition: 'Outstanding amount exceeds $10,000',
      action: 'Create high-priority follow-up task',
      enabled: true,
      executions: 14,
      lastRun: '2025-03-24 14:32'
    },
    {
      id: 'wf_2',
      name: 'Enterprise Lead Automatic Assignment',
      trigger: 'New Enterprise Customer created',
      condition: 'Segment equals Tier 1',
      action: 'Assign to Sales Manager & Notify Slack',
      enabled: true,
      executions: 38,
      lastRun: '2025-03-25 09:15'
    }
  ],
  notifications: [
    { id: 'notif_1', title: 'System Security Audit Completed', message: 'All 42 security compliance checks passed successfully.', time: '10m ago', read: false, type: 'success' },
    { id: 'notif_2', title: 'New Enterprise Deal Won', message: 'Vanguard Bio closed for $180,000 annual contract.', time: '1h ago', read: false, type: 'revenue' },
    { id: 'notif_3', title: 'Inventory Alert: SKU-002', message: 'Stock level for Enterprise AI Accelerator Blade has dropped to 18 units.', time: '3h ago', read: true, type: 'warning' }
  ],
  auditLogs: [
    { id: 'log_1', user: 'Alexander Vance', action: 'SYSTEM_INIT', details: 'Initialized Nexus Enterprise OS state storage', timestamp: '2025-03-01 08:00:00', ip: '192.168.1.10' },
    { id: 'log_2', user: 'Sarah Jenkins', action: 'DEAL_CREATED', details: 'Created Global Cloud Migration deal for Acme Corp ($125,000)', timestamp: '2025-03-10 11:22:45', ip: '192.168.1.18' }
  ]
};

// --- LocalStorage Persistence Engine ---
const STORAGE_KEY = 'nexus_enterprise_os_state_v1';

export function loadPersistedState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_STATE));
      return INITIAL_STATE;
    }
    const parsed = JSON.parse(raw);
    // Ensure all required keys exist by merging with initial state
    return { ...INITIAL_STATE, ...parsed };
  } catch (err) {
    console.error('Failed to load state from localStorage:', err);
    return INITIAL_STATE;
  }
}

export function savePersistedState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    return true;
  } catch (err) {
    console.error('Failed to save state to localStorage:', err);
    return false;
  }
}

export function resetPersistedState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_STATE));
    return INITIAL_STATE;
  } catch (err) {
    console.error('Failed to reset state:', err);
    return INITIAL_STATE;
  }
}

// --- Role-Based Permission Guards ---
const ROLE_PERMISSIONS = {
  'Super Administrator': ['all'],
  'Company Administrator': ['command_center', 'crm', 'projects', 'finance', 'inventory', 'hr', 'support', 'bi', 'automation', 'settings'],
  'Finance Manager': ['command_center', 'finance', 'bi', 'settings'],
  'Sales Manager': ['command_center', 'crm', 'support', 'bi'],
  'Project Manager': ['command_center', 'projects', 'support'],
  'HR Manager': ['command_center', 'hr', 'support'],
  'Employee': ['command_center', 'projects', 'support']
};

export function checkPermission(userRole, moduleName) {
  if (!userRole) return false;
  const permissions = ROLE_PERMISSIONS[userRole] || [];
  if (permissions.includes('all')) return true;
  return permissions.includes(moduleName);
}

// --- Workflow Automation Execution Engine (Trigger -> Condition -> Action) ---
export function executeWorkflowEngine(state, eventType, eventPayload) {
  const activeWorkflows = (state.workflows || []).filter(w => w.enabled);
  let stateUpdates = { ...state };
  let triggeredCount = 0;

  activeWorkflows.forEach(wf => {
    let isTriggered = false;

    // Evaluate Trigger
    if (wf.trigger.toLowerCase().includes('invoice') && eventType === 'INVOICE_OVERDUE') {
      isTriggered = true;
    } else if (wf.trigger.toLowerCase().includes('customer') && eventType === 'CUSTOMER_CREATED') {
      isTriggered = true;
    } else if (eventType === 'MANUAL_TEST') {
      isTriggered = true;
    }

    if (isTriggered) {
      // Evaluate Condition
      let conditionPassed = true;
      if (wf.condition.toLowerCase().includes('$10,000') && eventPayload?.amount) {
        conditionPassed = eventPayload.amount > 10000;
      } else if (wf.condition.toLowerCase().includes('tier 1') && eventPayload?.segment) {
        conditionPassed = eventPayload.segment === 'Tier 1';
      }

      if (conditionPassed) {
        triggeredCount++;
        // Perform Action
        const now = new Date().toISOString().replace('T', ' ').substring(0, 19);
        wf.executions = (wf.executions || 0) + 1;
        wf.lastRun = now;

        if (wf.action.toLowerCase().includes('task') || wf.action.toLowerCase().includes('follow-up')) {
          const newTask = {
            id: `task_auto_${Date.now()}`,
            title: `Automated Follow-up: ${eventPayload?.name || eventPayload?.id || 'Enterprise Event'}`,
            project: 'Nexus OS v4.0 Release',
            status: 'todo',
            priority: 'Urgent',
            assignee: 'Alexander Vance',
            dueDate: new Date(Date.now() + 86400000 * 2).toISOString().split('T')[0]
          };
          stateUpdates.tasks = [newTask, ...(stateUpdates.tasks || [])];
        }

        // Log notification
        const newNotif = {
          id: `notif_${Date.now()}`,
          title: `Workflow Triggered: ${wf.name}`,
          message: `Successfully executed action for trigger event "${wf.trigger}".`,
          time: 'Just now',
          read: false,
          type: 'success'
        };
        stateUpdates.notifications = [newNotif, ...(stateUpdates.notifications || [])];
      }
    }
  });

  return { state: stateUpdates, triggeredCount };
}

// --- Formatting Helpers ---
export function formatCurrency(amount, currency = 'USD') {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency,
    maximumFractionDigits: 0
  }).format(amount || 0);
}

export function formatNumber(num) {
  return new Intl.NumberFormat('en-US').format(num || 0);
}