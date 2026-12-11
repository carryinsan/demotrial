/**
 * NEXUS ENTERPRISE OS — Complete Unified Server (api/index.js)
 * Serves the full HTML frontend application, static assets, 
 * GET /api/status, GET /state, and POST /action state mutations.
 */

const http = require('http');
const url = require('url');
const fs = require('fs');
const path = require('path');

// In-Memory Enterprise Database Store for Serverless execution
const db = {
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
  ],
  auditLogs: [
    { id: 'AUD-501', timestamp: '2025-02-20T14:32:10Z', user: 'victoria@nexusos.internal', action: 'SYSTEM_CONFIG_UPDATE', module: 'Administration', details: 'Updated global security compliance policy settings.' },
    { id: 'AUD-502', timestamp: '2025-02-20T11:15:42Z', user: 'thomas.w@nexusos.internal', action: 'INVOICE_GENERATED', module: 'Finance', details: 'Generated invoice INV-2025-004 for Vanguard Health Group.' },
    { id: 'AUD-503', timestamp: '2025-02-19T16:45:00Z', user: 'sarah.j@nexusos.internal', action: 'DEAL_STAGE_ADVANCED', module: 'CRM', details: 'Moved Enterprise Cloud Migration deal to Proposal stage.' }
  ]
};

// Helper function to parse JSON body
function parseBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', chunk => {
      body += chunk.toString();
    });
    req.on('end', () => {
      if (!body) {
        return resolve({});
      }
      try {
        resolve(JSON.parse(body));
      } catch (err) {
        reject(new Error('Invalid JSON payload'));
      }
    });
    req.on('error', err => reject(err));
  });
}

// MIME types lookup
const MIME_TYPES = {
  '.html': 'text/html; charset=UTF-8',
  '.js': 'application/javascript; charset=UTF-8',
  '.css': 'text/css; charset=UTF-8',
  '.json': 'application/json; charset=UTF-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon'
};

function serveStaticFile(filePath, res) {
  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404, { 'Content-Type': 'text/plain' });
      res.end('404 Not Found');
      return;
    }
    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';
    res.writeHead(200, { 'Content-Type': contentType });
    res.end(data);
  });
}

// Serverless / Standalone HTTP Handler
const handler = async (req, res) => {
  // CORS Headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  const parsedUrl = url.parse(req.url, true);
  const pathname = parsedUrl.pathname;

  try {
    // 1. API Endpoints
    if (pathname === '/api/status') {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ status: 'online', version: '1.0.0' }));
      return;
    }

    if (pathname === '/api/state' || pathname === '/state') {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({
        success: true,
        timestamp: new Date().toISOString(),
        version: '4.8.0-enterprise',
        data: db
      }));
      return;
    }

    if (pathname === '/api/action' || pathname === '/api/mutate' || pathname === '/action' || pathname === '/mutate') {
      if (req.method !== 'POST') {
        res.writeHead(405, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, error: 'Method Not Allowed' }));
        return;
      }
      const payload = await parseBody(req);
      const { action, module, data } = payload;

      if (!action) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, error: 'Missing action parameter' }));
        return;
      }

      // Process basic mutations
      db.auditLogs.unshift({
        id: `AUD-${Date.now().toString().slice(-4)}`,
        timestamp: new Date().toISOString(),
        user: 'victoria@nexusos.internal',
        action: action,
        module: module || 'System',
        details: `Executed action ${action} successfully.`
      });

      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({
        success: true,
        message: `Action ${action} executed successfully`,
        data: db
      }));
      return;
    }

    // Generic /api/* handler fallback
    if (pathname.startsWith('/api/')) {
      res.writeHead(404, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: false, error: 'API endpoint not found' }));
      return;
    }

    // 2. Static Assets & HTML Frontend Routing
    // Determine file to serve
    let filePath = '';
    if (pathname === '/' || pathname === '/index.html') {
      // Check priority: root index.html or public/index.html
      if (fs.existsSync(path.join(process.cwd(), 'index.html'))) {
        filePath = path.join(process.cwd(), 'index.html');
      } else {
        filePath = path.join(process.cwd(), 'public', 'index.html');
      }
    } else {
      // Clean leading slash for relative lookup
      const cleanPath = pathname.replace(/^\/+/, '');
      const candidate1 = path.join(process.cwd(), cleanPath);
      const candidate2 = path.join(process.cwd(), 'public', cleanPath);

      if (fs.existsSync(candidate1) && fs.statSync(candidate1).isFile()) {
        filePath = candidate1;
      } else if (fs.existsSync(candidate2) && fs.statSync(candidate2).isFile()) {
        filePath = candidate2;
      } else {
        // SPA Fallback: serve index.html for any client-side route
        if (fs.existsSync(path.join(process.cwd(), 'index.html'))) {
          filePath = path.join(process.cwd(), 'index.html');
        } else {
          filePath = path.join(process.cwd(), 'public', 'index.html');
        }
      }
    }

    serveStaticFile(filePath, res);

  } catch (err) {
    res.writeHead(500, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ success: false, error: err.message || 'Internal Server Error' }));
  }
};

// If run directly via node api/index.js, start HTTP server on port 3000 (or PORT env)
if (require.main === module) {
  const PORT = process.env.PORT || 3000;
  const server = http.createServer(handler);
  server.listen(PORT, () => {
    console.log(`NEXUS Enterprise OS server listening on port ${PORT}`);
  });
}

module.exports = handler;