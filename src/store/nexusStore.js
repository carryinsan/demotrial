// src/store/nexusStore.js
// NEXUS Enterprise OS — Centralized State, Persistence & Workflow Engine

import { useState, useEffect, useCallback } from 'react';

const STORAGE_KEY = 'nexus_enterprise_os_state_v1';

// Initial Comprehensive Demo Dataset
const initialDemoState = {
  currentUser: {
    id: 'usr_001',
    name: 'Alexandra Vance',
    email: 'alexandra.vance@nexus-os.corp',
    role: 'Super Administrator', // Super Administrator, Company Administrator, Finance Manager, Sales Manager, Project Manager, HR Manager, Employee
    department: 'Executive Office',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    permissions: ['all']
  },
  settings: {
    companyName: 'Nexus Global Technologies Inc.',
    currency: '₹',
    fiscalYearStart: 'April',
    theme: 'dark',
    notificationsEnabled: true,
    autoSaveInterval: 30,
  },
  customers: [
    {
      id: 'cust_01',
      name: 'Acme Corporation',
      contactPerson: 'Jonathan Sterling',
      email: 'j.sterling@acmecorp.io',
      phone: '+1 (555) 382-9100',
      company: 'Acme Corp',
      segment: 'Enterprise',
      status: 'Active',
      lifetimeValue: 1450000,
      assignedTo: 'Alexandra Vance',
      createdAt: '2024-01-15',
      notes: 'Key enterprise account evaluating global rollout of Nexus ERP.'
    },
    {
      id: 'cust_02',
      name: 'Stark Industries',
      contactPerson: 'Pepper Potts',
      email: 'ppotts@stark.ind',
      phone: '+1 (555) 948-2211',
      company: 'Stark Industries',
      segment: 'Strategic',
      status: 'Active',
      lifetimeValue: 3200000,
      assignedTo: 'Marcus Thorne',
      createdAt: '2024-02-10',
      notes: 'High-volume compute infrastructure contract.'
    },
    {
      id: 'cust_03',
      name: 'Apex BioTech Labs',
      contactPerson: 'Dr. Aris Thorne',
      email: 'a.thorne@apexbio.org',
      phone: '+1 (555) 723-4490',
      company: 'Apex Bio',
      segment: 'Mid-Market',
      status: 'Pending',
      lifetimeValue: 680000,
      assignedTo: 'Elena Rostova',
      createdAt: '2024-03-01',
      notes: 'Compliance security audit underway.'
    },
    {
      id: 'cust_04',
      name: 'Vanguard Financial',
      contactPerson: 'Claire Dupont',
      email: 'c.dupont@vanguardfin.com',
      phone: '+1 (555) 891-3322',
      company: 'Vanguard Group',
      segment: 'Enterprise',
      status: 'Active',
      lifetimeValue: 2100000,
      assignedTo: 'Alexandra Vance',
      createdAt: '2024-03-15',
      notes: 'Automated trading analytics integration.'
    }
  ],
  deals: [
    {
      id: 'deal_01',
      title: 'Global Cloud Migration',
      customerId: 'cust_01',
      customerName: 'Acme Corporation',
      value: 450000,
      stage: 'Proposal', // Lead, Contacted, Proposal, Negotiation, Closed Won, Closed Lost
      probability: 75,
      expectedClose: '2024-06-30',
      owner: 'Alexandra Vance'
    },
    {
      id: 'deal_02',
      title: 'Quantum Security Suite',
      customerId: 'cust_02',
      customerName: 'Stark Industries',
      value: 1200000,
      stage: 'Negotiation',
      probability: 90,
      expectedClose: '2024-05-15',
      owner: 'Marcus Thorne'
    },
    {
      id: 'deal_03',
      title: 'Genomics Data Lake',
      customerId: 'cust_03',
      customerName: 'Apex BioTech Labs',
      value: 280000,
      stage: 'Lead',
      probability: 30,
      expectedClose: '2024-07-31',
      owner: 'Elena Rostova'
    },
    {
      id: 'deal_04',
      title: 'Algorithmic Risk Engine',
      customerId: 'cust_04',
      customerName: 'Vanguard Financial',
      value: 850000,
      stage: 'Closed Won',
      probability: 100,
      expectedClose: '2024-04-01',
      owner: 'Alexandra Vance'
    }
  ],
  projects: [
    {
      id: 'proj_01',
      name: 'Project Orion — Core OS Rewrite',
      code: 'ORION',
      status: 'In Progress', // Planning, In Progress, Review, Completed, On Hold
      priority: 'Critical',
      progress: 68,
      budget: 1500000,
      spent: 1020000,
      deadline: '2024-09-30',
      lead: 'Alexandra Vance',
      team: ['Alexandra Vance', 'Marcus Thorne', 'Devon Miles'],
      description: 'Complete overhaul of the Nexus microkernel and distributed processing pipeline.'
    },
    {
      id: 'proj_02',
      name: 'Cybersecurity Hardening & ISO 27001',
      code: 'SEC-27',
      status: 'In Progress',
      priority: 'High',
      progress: 85,
      budget: 600000,
      spent: 510000,
      deadline: '2024-05-30',
      lead: 'Elena Rostova',
      team: ['Elena Rostova', 'Jin Park'],
      description: 'End-to-end cryptographic audit and penetration testing.'
    },
    {
      id: 'proj_03',
      name: 'Autonomous Supply Chain AI',
      code: 'SUP-AI',
      status: 'Planning',
      priority: 'Medium',
      progress: 20,
      budget: 950000,
      spent: 190000,
      deadline: '2024-12-15',
      lead: 'Marcus Thorne',
      team: ['Marcus Thorne', 'Sarah Jenkins'],
      description: 'Predictive inventory rebalancing utilizing deep reinforcement learning.'
    }
  ],
  tasks: [
    {
      id: 'task_01',
      projectId: 'proj_01',
      title: 'Implement Distributed Raft Consensus',
      status: 'In Progress', // Todo, In Progress, Review, Done
      priority: 'Urgent',
      assignee: 'Marcus Thorne',
      dueDate: '2024-05-10',
      estimateHours: 40
    },
    {
      id: 'task_02',
      projectId: 'proj_01',
      title: 'Optimize React Server Component Hydration',
      status: 'Done',
      priority: 'High',
      assignee: 'Alexandra Vance',
      dueDate: '2024-04-20',
      estimateHours: 24
    },
    {
      id: 'task_03',
      projectId: 'proj_02',
      title: 'Zero-Trust IAM Policy Enforcement',
      status: 'Review',
      priority: 'High',
      assignee: 'Elena Rostova',
      dueDate: '2024-05-02',
      estimateHours: 32
    },
    {
      id: 'task_04',
      projectId: 'proj_03',
      title: 'Dataset Ingestion Pipeline v1',
      status: 'Todo',
      priority: 'Medium',
      assignee: 'Sarah Jenkins',
      dueDate: '2024-06-01',
      estimateHours: 60
    }
  ],
  finances: {
    revenue: 14850000,
    mrr: 1250000,
    arr: 15000000,
    netProfit: 4620000,
    opex: 10230000,
    cac: 1250,
    cltv: 45000,
    conversionRate: 24.8,
    employeeProductivity: 94.2,
    outstandingInvoicesTotal: 840000,
    retentionRate: 98.4,
    businessHealthScore: 96.5,
    invoices: [
      {
        id: 'INV-2024-001',
        customer: 'Acme Corporation',
        amount: 450000,
        issueDate: '2024-04-01',
        dueDate: '2024-05-01',
        status: 'Paid',
        category: 'Enterprise Subscription'
      },
      {
        id: 'INV-2024-002',
        customer: 'Stark Industries',
        amount: 840000,
        issueDate: '2024-04-10',
        dueDate: '2024-05-10',
        status: 'Pending',
        category: 'Compute Infrastructure'
      },
      {
        id: 'INV-2024-003',
        customer: 'Vanguard Financial',
        amount: 320000,
        issueDate: '2024-03-15',
        dueDate: '2024-04-15',
        status: 'Overdue',
        category: 'Risk Analytics API'
      }
    ],
    expenses: [
      {
        id: 'EXP-101',
        title: 'AWS Enterprise Cloud Cluster',
        category: 'Infrastructure',
        amount: 145000,
        date: '2024-04-01',
        status: 'Approved'
      },
      {
        id: 'EXP-102',
        title: 'Global Executive Offsite - Zurich',
        category: 'Operations',
        amount: 98000,
        date: '2024-04-05',
        status: 'Approved'
      },
      {
        id: 'EXP-103',
        title: 'OpenAI Enterprise LLM Tokens',
        category: 'Software & API',
        amount: 62000,
        date: '2024-04-12',
        status: 'Pending'
      }
    ]
  },
  inventory: [
    {
      id: 'SKU-001',
      name: 'Nexus SecureEdge Hardware Gateway v4',
      sku: 'NSG-400',
      category: 'Hardware Appliance',
      stock: 342,
      reorderThreshold: 50,
      warehouse: 'Primary Hub - Frankfurt',
      unitPrice: 1250,
      supplier: 'Foxconn Industrial'
    },
    {
      id: 'SKU-002',
      name: 'Quantum Encrypted USB Cryptostick',
      sku: 'QES-10',
      category: 'Security Accessories',
      stock: 1420,
      reorderThreshold: 200,
      warehouse: 'Secondary Hub - Chicago',
      unitPrice: 85,
      supplier: 'Yubico Global'
    },
    {
      id: 'SKU-003',
      name: 'Enterprise Neural Accelerator Blade',
      sku: 'NAB-88',
      category: 'Server Components',
      stock: 24,
      reorderThreshold: 30,
      warehouse: 'Primary Hub - Frankfurt',
      unitPrice: 4800,
      supplier: 'NVIDIA Corp'
    }
  ],
  employees: [
    {
      id: 'emp_01',
      name: 'Alexandra Vance',
      position: 'Chief Executive Officer',
      department: 'Executive Office',
      email: 'alexandra.vance@nexus-os.corp',
      status: 'Active',
      salary: 350000,
      joinDate: '2021-01-10'
    },
    {
      id: 'emp_02',
      name: 'Marcus Thorne',
      position: 'VP of Engineering',
      department: 'Engineering',
      email: 'marcus.thorne@nexus-os.corp',
      status: 'Active',
      salary: 260000,
      joinDate: '2021-03-15'
    },
    {
      id: 'emp_03',
      name: 'Elena Rostova',
      position: 'Head of Information Security',
      department: 'Security & Compliance',
      email: 'elena.rostova@nexus-os.corp',
      status: 'Active',
      salary: 240000,
      joinDate: '2022-06-01'
    },
    {
      id: 'emp_04',
      name: 'Sarah Jenkins',
      position: 'Senior Financial Controller',
      department: 'Finance & Accounting',
      email: 'sarah.jenkins@nexus-os.corp',
      status: 'Active',
      salary: 190000,
      joinDate: '2022-11-20'
    }
  ],
  tickets: [
    {
      id: 'TICK-901',
      subject: 'SSO SAML 2.0 Integration Timeout',
      customer: 'Acme Corporation',
      priority: 'High',
      status: 'Open',
      category: 'Authentication',
      assignee: 'Marcus Thorne',
      created: '2024-04-18 10:24',
      slaHoursRemaining: 4.5
    },
    {
      id: 'TICK-902',
      subject: 'Custom Webhook Payload Missing Signature Header',
      customer: 'Stark Industries',
      priority: 'Medium',
      status: 'In Progress',
      category: 'API & Webhooks',
      assignee: 'Elena Rostova',
      created: '2024-04-17 14:10',
      slaHoursRemaining: 18.2
    },
    {
      id: 'TICK-903',
      subject: 'Billing Currency Conversion Discrepancy (GBP to USD)',
      customer: 'Vanguard Financial',
      priority: 'Urgent',
      status: 'Resolved',
      category: 'Billing',
      assignee: 'Sarah Jenkins',
      created: '2024-04-15 09:00',
      slaHoursRemaining: 0
    }
  ],
  workflows: [
    {
      id: 'wf_01',
      name: 'High-Value Invoice Overdue Escalation',
      trigger: 'Invoice becomes overdue',
      condition: 'Outstanding amount exceeds ₹500,000',
      action: 'Create high-priority follow-up task and notify CFO',
      enabled: true,
      executionCount: 14,
      lastExecuted: '2024-04-18 08:30'
    },
    {
      id: 'wf_02',
      name: 'Low Inventory Automated Reorder',
      trigger: 'Stock quantity drops below threshold',
      condition: 'Stock < Reorder Threshold',
      action: 'Generate purchase order to preferred supplier',
      enabled: true,
      executionCount: 29,
      lastExecuted: '2024-04-17 19:15'
    }
  ],
  notifications: [
    {
      id: 'notif_01',
      title: 'New Enterprise Deal Won',
      message: 'Vanguard Financial closed for ₹850,000.',
      timestamp: '10 minutes ago',
      read: false,
      category: 'CRM'
    },
    {
      id: 'notif_02',
      title: 'SLA Warning',
      message: 'Ticket TICK-901 has 4.5 hours remaining before SLA breach.',
      timestamp: '1 hour ago',
      read: false,
      category: 'Support'
    },
    {
      id: 'notif_03',
      title: 'Workflow Executed',
      message: 'Low Inventory Automated Reorder successfully triggered for SKU-003.',
      timestamp: '5 hours ago',
      read: true,
      category: 'Automation'
    }
  ],
  auditLogs: [
    {
      id: 'audit_01',
      timestamp: '2024-04-18 10:20:15',
      user: 'Alexandra Vance',
      action: 'UPDATE_DEAL_STAGE',
      details: 'Moved deal Vanguard Financial from Negotiation to Closed Won'
    },
    {
      id: 'audit_02',
      timestamp: '2024-04-18 09:11:04',
      user: 'Sarah Jenkins',
      action: 'CREATE_INVOICE',
      details: 'Generated INV-2024-002 for Stark Industries (₹840,000)'
    }
  ]
};

export function getNexusState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(initialDemoState));
      return initialDemoState;
    }
    return JSON.parse(raw);
  } catch (err) {
    console.error('Failed to load Nexus state from localStorage:', err);
    return initialDemoState;
  }
}

export function saveNexusState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    window.dispatchEvent(new CustomEvent('nexus-state-updated', { detail: state }));
  } catch (err) {
    console.error('Failed to save Nexus state:', err);
  }
}

// Central Workflow Automation Execution Engine
export function runWorkflowEngine(state, triggerType, payload) {
  let modified = false;
  const newNotifications = [...state.notifications];
  const newAuditLogs = [...state.auditLogs];

  state.workflows.forEach(wf => {
    if (!wf.enabled) return;

    let conditionMet = false;
    if (wf.id === 'wf_01' && triggerType === 'INVOICE_OVERDUE') {
      if (payload && payload.amount > 500000) {
        conditionMet = true;
      }
    } else if (wf.id === 'wf_02' && triggerType === 'STOCK_LOW') {
      conditionMet = true;
    }

    if (conditionMet) {
      modified = true;
      wf.executionCount = (wf.executionCount || 0) + 1;
      wf.lastExecuted = new Date().toISOString().replace('T', ' ').substring(0, 19);

      // Trigger Action
      const notif = {
        id: 'notif_' + Math.random().toString(36).substr(2, 9),
        title: `Automation Triggered: ${wf.name}`,
        message: `Executed action for trigger [${wf.trigger}] with condition [${wf.condition}]`,
        timestamp: 'Just now',
        read: false,
        category: 'Automation'
      };
      newNotifications.unshift(notif);

      const audit = {
        id: 'audit_' + Math.random().toString(36).substr(2, 9),
        timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
        user: 'Nexus Automation Engine',
        action: 'EXECUTE_WORKFLOW',
        details: `Successfully executed workflow "${wf.name}"`
      };
      newAuditLogs.unshift(audit);
    }
  });

  if (modified) {
    return {
      ...state,
      workflows: [...state.workflows],
      notifications: newNotifications,
      auditLogs: newAuditLogs
    };
  }

  return state;
}

// React custom hook for state access & mutation throughout the app
export function useNexusStore() {
  const [state, setState] = useState(getNexusState);

  useEffect(() => {
    const handleStorageUpdate = (e) => {
      if (e.detail) {
        setState(e.detail);
      } else {
        setState(getNexusState());
      }
    };
    window.addEventListener('nexus-state-updated', handleStorageUpdate);
    return () => window.removeEventListener('nexus-state-updated', handleStorageUpdate);
  }, []);

  const updateState = useCallback((updater) => {
    setState(prevState => {
      const nextState = typeof updater === 'function' ? updater(prevState) : updater;
      saveNexusState(nextState);
      return nextState;
    });
  }, []);

  // Comprehensive Mutator helpers
  const addCustomer = useCallback((customerData) => {
    updateState(prev => {
      const newCust = { id: 'cust_' + Math.random().toString(36).substr(2, 6), createdAt: new Date().toISOString().split('T')[0], ...customerData };
      const next = { ...prev, customers: [newCust, ...prev.customers] };
      return runWorkflowEngine(next, 'CUSTOMER_CREATED', newCust);
    });
  }, [updateState]);

  const updateCustomer = useCallback((id, customerData) => {
    updateState(prev => ({
      ...prev,
      customers: prev.customers.map(c => c.id === id ? { ...c, ...customerData } : c)
    }));
  }, [updateState]);

  const deleteCustomer = useCallback((id) => {
    updateState(prev => ({
      ...prev,
      customers: prev.customers.filter(c => c.id !== id)
    }));
  }, [updateState]);

  const addDeal = useCallback((dealData) => {
    updateState(prev => {
      const newDeal = { id: 'deal_' + Math.random().toString(36).substr(2, 6), ...dealData };
      const next = { ...prev, deals: [newDeal, ...prev.deals] };
      return runWorkflowEngine(next, 'DEAL_CREATED', newDeal);
    });
  }, [updateState]);

  const updateDealStage = useCallback((dealId, newStage) => {
    updateState(prev => {
      const nextDeals = prev.deals.map(d => d.id === dealId ? { ...d, stage: newStage, probability: newStage === 'Closed Won' ? 100 : d.probability } : d);
      const next = { ...prev, deals: nextDeals };
      return runWorkflowEngine(next, 'DEAL_STAGE_UPDATED', { dealId, newStage });
    });
  }, [updateState]);

  const addProject = useCallback((projectData) => {
    updateState(prev => ({
      ...prev,
      projects: [{ id: 'proj_' + Math.random().toString(36).substr(2, 6), progress: 0, spent: 0, ...projectData }, ...prev.projects]
    }));
  }, [updateState]);

  const addTask = useCallback((taskData) => {
    updateState(prev => ({
      ...prev,
      tasks: [{ id: 'task_' + Math.random().toString(36).substr(2, 6), ...taskData }, ...prev.tasks]
    }));
  }, [updateState]);

  const updateTaskStatus = useCallback((taskId, newStatus) => {
    updateState(prev => ({
      ...prev,
      tasks: prev.tasks.map(t => t.id === taskId ? { ...t, status: newStatus } : t)
    }));
  }, [updateState]);

  const addInvoice = useCallback((invoiceData) => {
    updateState(prev => {
      const newInv = { id: 'INV-2024-' + Math.floor(100 + Math.random() * 900), ...invoiceData };
      const nextInvoices = [newInv, ...prev.finances.invoices];
      const nextFinances = { ...prev.finances, invoices: nextInvoices };
      const next = { ...prev, finances: nextFinances };
      return runWorkflowEngine(next, 'INVOICE_CREATED', newInv);
    });
  }, [updateState]);

  const addExpense = useCallback((expenseData) => {
    updateState(prev => ({
      ...prev,
      finances: {
        ...prev.finances,
        expenses: [{ id: 'EXP-' + Math.floor(100 + Math.random() * 900), ...expenseData }, ...prev.finances.expenses]
      }
    }));
  }, [updateState]);

  const addInventoryItem = useCallback((itemData) => {
    updateState(prev => ({
      ...prev,
      inventory: [{ id: 'SKU-' + Math.floor(100 + Math.random() * 900), ...itemData }, ...prev.inventory]
    }));
  }, [updateState]);

  const addEmployee = useCallback((empData) => {
    updateState(prev => ({
      ...prev,
      employees: [{ id: 'emp_' + Math.random().toString(36).substr(2, 6), status: 'Active', ...empData }, ...prev.employees]
    }));
  }, [updateState]);

  const addTicket = useCallback((ticketData) => {
    updateState(prev => ({
      ...prev,
      tickets: [{ id: 'TICK-' + Math.floor(100 + Math.random() * 900), created: new Date().toISOString().replace('T', ' ').substring(0, 16), ...ticketData }, ...prev.tickets]
    }));
  }, [updateState]);

  const toggleWorkflow = useCallback((workflowId) => {
    updateState(prev => ({
      ...prev,
      workflows: prev.workflows.map(wf => wf.id === workflowId ? { ...wf, enabled: !wf.enabled } : wf)
    }));
  }, [updateState]);

  const markNotificationRead = useCallback((notifId) => {
    updateState(prev => ({
      ...prev,
      notifications: prev.notifications.map(n => n.id === notifId ? { ...n, read: true } : n)
    }));
  }, [updateState]);

  const setRole = useCallback((roleName) => {
    updateState(prev => ({
      ...prev,
      currentUser: { ...prev.currentUser, role: roleName }
    }));
  }, [updateState]);

  return {
    state,
    updateState,
    addCustomer,
    updateCustomer,
    deleteCustomer,
    addDeal,
    updateDealStage,
    addProject,
    addTask,
    updateTaskStatus,
    addInvoice,
    addExpense,
    addInventoryItem,
    addEmployee,
    addTicket,
    toggleWorkflow,
    markNotificationRead,
    setRole
  };
}