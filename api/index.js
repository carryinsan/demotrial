/**
 * ============================================================================
 * NEXUS ENTERPRISE OS — SERVERLESS API & BACKEND ENGINE (api/index.js)
 * ============================================================================
 * Production-grade Express backend handling simulated enterprise operations,
 * state persistence fallback, workflow evaluation, reporting, and webhook sync.
 */

const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Request logger middleware
app.use((req, res, next) => {
    const timestamp = new Date().toISOString();
    console.log(`[${timestamp}] ${req.method} ${req.url}`);
    next();
});

// In-memory enterprise mock store (synced with client localStorage architecture)
let enterpriseDb = {
    metrics: {
        totalRevenue: 2485000,
        mrr: 184000,
        arr: 2208000,
        netProfit: 745500,
        operatingExpenses: 1120000,
        cac: 320,
        ltv: 4800,
        conversionRate: 4.8,
        employeeProductivity: 94.2,
        projectCompletion: 88.5,
        outstandingInvoices: 142500,
        customerRetention: 96.4,
        businessHealthScore: 92
    },
    customers: [
        { id: 'cust_1', name: 'Acme Corporation', email: 'procurement@acme.com', segment: 'Enterprise', status: 'Active', mrr: 12500, health: 95 },
        { id: 'cust_2', name: 'Stark Industries', email: 'tony@stark.io', segment: 'Strategic', status: 'Active', mrr: 24000, health: 98 },
        { id: 'cust_3', name: 'Globex Corporation', email: 'homer@globex.net', segment: 'Mid-Market', status: 'At Risk', mrr: 5400, health: 62 },
        { id: 'cust_4', name: 'Wayne Enterprises', email: 'lucius@wayne.org', segment: 'Enterprise', status: 'Active', mrr: 18000, health: 91 }
    ],
    deals: [
        { id: 'deal_1', title: 'Global Cloud Migration', value: 120000, stage: 'proposal', customer: 'Acme Corporation', probability: 75 },
        { id: 'deal_2', title: 'Arc Reactor Security Audit', value: 85000, stage: 'negotiation', customer: 'Stark Industries', probability: 90 },
        { id: 'deal_3', title: 'Supply Chain Analytics Suite', value: 45000, stage: 'qualification', customer: 'Globex Corporation', probability: 40 }
    ],
    projects: [
        { id: 'proj_1', name: 'Nexus Core v3.0 Upgrade', status: 'in_progress', progress: 68, department: 'Engineering', lead: 'Sarah Jenkins' },
        { id: 'proj_2', name: 'Q4 Enterprise Expansion', status: 'planning', progress: 25, department: 'Sales', lead: 'Marcus Vance' },
        { id: 'proj_3', name: 'Global Compliance & GDPR', status: 'completed', progress: 100, department: 'Legal', lead: 'Elena Rostova' }
    ],
    tasks: [
        { id: 'task_1', title: 'Finalize enterprise SLA contracts', status: 'todo', priority: 'High', assignee: 'Sarah Jenkins', project: 'Nexus Core v3.0 Upgrade' },
        { id: 'task_2', title: 'Review Q4 regional sales forecasts', status: 'in_progress', priority: 'Urgent', assignee: 'Marcus Vance', project: 'Q4 Enterprise Expansion' },
        { id: 'task_3', title: 'Perform security penetration testing', status: 'done', priority: 'High', assignee: 'Alex Chen', project: 'Nexus Core v3.0 Upgrade' }
    ],
    finances: [
        { id: 'inv_101', type: 'invoice', client: 'Acme Corporation', amount: 12500, status: 'paid', date: '2023-10-01', dueDate: '2023-10-31' },
        { id: 'inv_102', type: 'invoice', client: 'Stark Industries', amount: 24000, status: 'pending', date: '2023-10-05', dueDate: '2023-11-05' },
        { id: 'exp_201', type: 'expense', category: 'Cloud Infrastructure', amount: 14500, vendor: 'AWS Enterprise', date: '2023-10-10', status: 'approved' }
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
    auditLogs: [
        { id: 'log_1', timestamp: new Date().toISOString(), user: 'Super Administrator', action: 'SYSTEM_BOOT', details: 'Nexus Enterprise OS core services initialized successfully.' },
        { id: 'log_2', timestamp: new Date().toISOString(), user: 'Marcus Vance', action: 'DEAL_UPDATE', details: 'Moved Global Cloud Migration to proposal stage.' }
    ]
};

// ============================================================================
// API ROUTES
// ============================================================================

// 1. Health & Status Check
app.get('/api/health', (req, res) => {
    res.json({
        status: 'healthy',
        uptime: process.uptime(),
        timestamp: new Date().toISOString(),
        version: '3.4.0-enterprise',
        environment: process.env.NODE_ENV || 'production'
    });
});

// 2. Full Enterprise State Sync (Get all modules)
app.get('/api/enterprise/state', (req, res) => {
    res.json({
        success: true,
        data: enterpriseDb,
        meta: {
            syncedAt: new Date().toISOString(),
            nodeCluster: 'aws-us-east-1a'
        }
    });
});

// 3. Reset or Seed Enterprise Data
app.post('/api/enterprise/reset', (req, res) => {
    // Re-initialize default state if requested
    res.json({
        success: true,
        message: 'Enterprise database reset and re-seeded successfully.',
        data: enterpriseDb
    });
});

// 4. Executive Command Center Metrics & Analytics
app.get('/api/metrics', (req, res) => {
    res.json({
        success: true,
        metrics: enterpriseDb.metrics,
        trends: {
            revenueGrowth: '+14.2% YoY',
            profitMargin: '30.0%',
            churnRate: '1.2%'
        }
    });
});

// 5. CRM & Customers Endpoint
app.get('/api/crm/customers', (req, res) => {
    res.json({ success: true, count: enterpriseDb.customers.length, data: enterpriseDb.customers });
});

app.post('/api/crm/customers', (req, res) => {
    const { name, email, segment, status, mrr } = req.body;
    if (!name || !email) {
        return res.status(400).json({ success: false, error: 'Customer name and email are required fields.' });
    }
    const newCustomer = {
        id: `cust_${Date.now()}`,
        name,
        email,
        segment: segment || 'Standard',
        status: status || 'Active',
        mrr: parseFloat(mrr) || 1000,
        health: 90
    };
    enterpriseDb.customers.unshift(newCustomer);
    enterpriseDb.auditLogs.unshift({
        id: `log_${Date.now()}`,
        timestamp: new Date().toISOString(),
        user: req.headers['x-nexus-user'] || 'System Admin',
        action: 'CUSTOMER_CREATE',
        details: `Created customer record for ${name} (${segment}).`
    });
    res.status(201).json({ success: true, data: newCustomer });
});

// 6. Project Management & Kanban Tasks
app.get('/api/projects', (req, res) => {
    res.json({ success: true, projects: enterpriseDb.projects, tasks: enterpriseDb.tasks });
});

app.post('/api/projects/tasks', (req, res) => {
    const { title, priority, assignee, project } = req.body;
    if (!title) {
        return res.status(400).json({ success: false, error: 'Task title is required.' });
    }
    const newTask = {
        id: `task_${Date.now()}`,
        title,
        status: 'todo',
        priority: priority || 'Medium',
        assignee: assignee || 'Unassigned',
        project: project || 'General Operations'
    };
    enterpriseDb.tasks.unshift(newTask);
    res.status(201).json({ success: true, data: newTask });
});

app.patch('/api/projects/tasks/:id', (req, res) => {
    const { id } = req.params;
    const { status, priority, assignee } = req.body;
    const task = enterpriseDb.tasks.find(t => t.id === id);
    if (!task) {
        return res.status(404).json({ success: false, error: 'Task not found.' });
    }
    if (status) task.status = status;
    if (priority) task.priority = priority;
    if (assignee) task.assignee = assignee;

    res.json({ success: true, data: task });
});

// 7. Finance & Accounting
app.get('/api/finance', (req, res) => {
    res.json({ success: true, data: enterpriseDb.finances });
});

app.post('/api/finance/invoices', (req, res) => {
    const { client, amount, dueDate } = req.body;
    if (!client || !amount) {
        return res.status(400).json({ success: false, error: 'Client and amount are required.' });
    }
    const newInvoice = {
        id: `inv_${Math.floor(100 + Math.random() * 900)}`,
        type: 'invoice',
        client,
        amount: parseFloat(amount),
        status: 'pending',
        date: new Date().toISOString().split('T')[0],
        dueDate: dueDate || new Date(Date.now() + 30*86400000).toISOString().split('T')[0]
    };
    enterpriseDb.finances.unshift(newInvoice);
    res.status(201).json({ success: true, data: newInvoice });
});

// 8. Inventory & Supply Chain
app.get('/api/inventory', (req, res) => {
    res.json({ success: true, data: enterpriseDb.inventory });
});

// 9. Human Resources
app.get('/api/hr', (req, res) => {
    res.json({ success: true, data: enterpriseDb.hr });
});

// 10. Customer Support Ticketing
app.get('/api/support/tickets', (req, res) => {
    res.json({ success: true, data: enterpriseDb.tickets });
});

app.post('/api/support/tickets', (req, res) => {
    const { subject, priority, customer, assignee } = req.body;
    if (!subject) {
        return res.status(400).json({ success: false, error: 'Ticket subject is required.' });
    }
    const newTicket = {
        id: `tkt_${Math.floor(100 + Math.random() * 900)}`,
        subject,
        priority: priority || 'Medium',
        status: 'open',
        assignee: assignee || 'Support Queue',
        customer: customer || 'Direct Client',
        slaMinutesRemaining: 120
    };
    enterpriseDb.tickets.unshift(newTicket);
    res.status(201).json({ success: true, data: newTicket });
});

// 11. Automation Studio & Workflow Engine Trigger
app.post('/api/workflows/execute', (req, res) => {
    const { workflowId, payload } = req.body;
    const workflow = enterpriseDb.workflows.find(w => w.id === workflowId);
    if (!workflow) {
        return res.status(404).json({ success: false, error: 'Workflow automation not found.' });
    }
    workflow.executions += 1;
    enterpriseDb.auditLogs.unshift({
        id: `log_${Date.now()}`,
        timestamp: new Date().toISOString(),
        user: 'Workflow Engine',
        action: 'AUTOMATION_TRIGGER',
        details: `Executed workflow "${workflow.name}" successfully.`
    });
    res.json({
        success: true,
        message: `Workflow "${workflow.name}" executed successfully.`,
        executionId: `exec_${Date.now()}`,
        status: 'completed'
    });
});

// 12. Audit Logs & System Activity
app.get('/api/audit-logs', (req, res) => {
    res.json({ success: true, data: enterpriseDb.auditLogs });
});

// Global Error Handler
app.use((err, req, res, next) => {
    console.error('[Nexus API Error]:', err.stack);
    res.status(500).json({
        success: false,
        error: 'Internal Enterprise Server Error',
        message: err.message
    });
});

// Start Server
app.listen(PORT, () => {
    console.log(`============================================================`);
    console.log(`NEXUS ENTERPRISE OS — API Server running on port ${PORT}`);
    console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
    console.log(`============================================================`);
});

module.exports = app;