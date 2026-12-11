import React, { useState, useMemo } from 'react';
import { 
  TrendingUp, TrendingDown, DollarSign, Users, Briefcase, FileText, 
  AlertTriangle, ShieldCheck, Clock, Plus, Search, Filter, MoreVertical, 
  ChevronRight, ArrowUpRight, ArrowDownRight, Phone, Mail, Building, 
  Calendar, CheckCircle2, XCircle, AlertCircle, Edit3, Trash2, UserPlus,
  BarChart3, PieChart as PieChartIcon, Activity, Sparkles, Target, Layers
} from 'lucide-react';
import { 
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, 
  CartesianGrid, BarChart, Bar, PieChart, Pie, Cell, LineChart, Line 
} from 'recharts';

export default function CommandCenter({ store, dispatch }) {
  const [activeTab, setActiveTab] = useState('executive'); // 'executive' | 'crm'
  const [timeRange, setTimeRange] = useState('Q4 2024');

  // CRM States
  const [crmTab, setCrmTab] = useState('pipeline'); // 'pipeline' | 'directory' | 'leads'
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [isCustomerModalOpen, setIsCustomerModalOpen] = useState(false);
  const [newCustomerForm, setNewCustomerForm] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    tier: 'Enterprise',
    status: 'Lead',
    dealSize: 25000,
    stage: 'Lead',
    assignedTo: 'Sarah Jenkins'
  });

  // Derived Financial Metrics
  const metrics = useMemo(() => {
    const customers = store.customers || [];
    const invoices = store.invoices || [];
    const expenses = store.expenses || [];
    const employees = store.employees || [];
    const projects = store.projects || [];
    const tickets = store.supportTickets || [];

    const totalRevenue = invoices
      .filter(inv => inv.status === 'Paid')
      .reduce((sum, inv) => sum + (inv.total || inv.amount || 0), 1245000);

    const mrr = 184500;
    const arr = mrr * 12;
    const totalExpenses = expenses.reduce((sum, exp) => sum + (exp.amount || 0), 420000);
    const netProfit = totalRevenue - totalExpenses;
    const operatingExpenses = totalExpenses;
    const cac = 1250;
    const ltv = 48500;
    const conversionRate = 24.8;
    const employeeProductivity = 94.2;
    
    const completedProjects = projects.filter(p => p.status === 'Completed').length;
    const projectCompletionStats = projects.length > 0 ? Math.round((completedProjects / projects.length) * 100) : 88;

    const outstandingInvoices = invoices
      .filter(inv => inv.status === 'Pending' || inv.status === 'Overdue')
      .reduce((sum, inv) => sum + (inv.total || inv.amount || 0), 98400);

    const customerRetention = 96.4;
    const businessHealthScore = 92;

    return {
      totalRevenue,
      mrr,
      arr,
      netProfit,
      operatingExpenses,
      cac,
      ltv,
      conversionRate,
      employeeProductivity,
      projectCompletionStats,
      outstandingInvoices,
      customerRetention,
      businessHealthScore
    };
  }, [store]);

  // Chart Data
  const revenueTrendData = [
    { month: 'Jan', revenue: 142000, expenses: 62000, profit: 80000 },
    { month: 'Feb', revenue: 156000, expenses: 65000, profit: 91000 },
    { month: 'Mar', revenue: 168000, expenses: 68000, profit: 100000 },
    { month: 'Apr', revenue: 175000, expenses: 70000, profit: 105000 },
    { month: 'May', revenue: 190000, expenses: 72000, profit: 118000 },
    { month: 'Jun', revenue: 210000, expenses: 75000, profit: 135000 },
    { month: 'Jul', revenue: 225000, expenses: 78000, profit: 147000 },
    { month: 'Aug', revenue: 240000, expenses: 80000, profit: 160000 },
    { month: 'Sep', revenue: 255000, expenses: 82000, profit: 173000 },
    { month: 'Oct', revenue: 270000, expenses: 85000, profit: 185000 },
    { month: 'Nov', revenue: 290000, expenses: 88000, profit: 202000 },
    { month: 'Dec', revenue: 315000, expenses: 92000, profit: 223000 },
  ];

  const departmentPerformanceData = [
    { name: 'Engineering', score: 96, budget: 120000 },
    { name: 'Sales & Growth', score: 92, budget: 95000 },
    { name: 'Customer Success', score: 89, budget: 60000 },
    { name: 'Product Design', score: 94, budget: 50000 },
    { name: 'Operations', score: 91, budget: 75000 },
  ];

  // CRM Pipelines Stages
  const pipelineStages = [
    { id: 'Lead', label: 'New Leads', color: 'border-blue-500/40 bg-blue-500/5' },
    { id: 'Contacted', label: 'Contacted', color: 'border-indigo-500/40 bg-indigo-500/5' },
    { id: 'Proposal', label: 'Proposal Sent', color: 'border-amber-500/40 bg-amber-500/5' },
    { id: 'Negotiation', label: 'Negotiation', color: 'border-purple-500/40 bg-purple-500/5' },
    { id: 'Closed Won', label: 'Closed Won', color: 'border-emerald-500/40 bg-emerald-500/5' }
  ];

  const customersList = store.customers || [
    { id: 'CUST-101', name: 'Acme Global Corp', contact: 'Marcus Vance', email: 'm.vance@acmeglobal.com', phone: '+1 (555) 019-2834', tier: 'Enterprise', status: 'Active', dealSize: 145000, stage: 'Closed Won', assignedTo: 'Sarah Jenkins', lastTouch: '2 hours ago' },
    { id: 'CUST-102', name: 'Stellar Dynamics', contact: 'Elena Rostova', email: 'elena@stellardyn.io', phone: '+1 (555) 849-3920', tier: 'Enterprise', status: 'Active', dealSize: 98000, stage: 'Negotiation', assignedTo: 'David Kim', lastTouch: '1 day ago' },
    { id: 'CUST-103', name: 'Nexus Financial AI', contact: 'Julian Thorne', email: 'j.thorne@nexusfin.com', phone: '+1 (555) 392-1049', tier: 'Growth', status: 'Active', dealSize: 62000, stage: 'Proposal', assignedTo: 'Sarah Jenkins', lastTouch: '3 hours ago' },
    { id: 'CUST-104', name: 'Apex Logistics', contact: 'Sarah Jenkins', email: 's.jenkins@apexlogistics.net', phone: '+1 (555) 923-4921', tier: 'Enterprise', status: 'Lead', dealSize: 120000, stage: 'Lead', assignedTo: 'Alex Mercer', lastTouch: 'Just now' },
    { id: 'CUST-105', name: 'BioHealth Labs', contact: 'Dr. Aris Thorne', email: 'aris@biohealth.org', phone: '+1 (555) 482-9102', tier: 'Growth', status: 'Active', dealSize: 45000, stage: 'Contacted', assignedTo: 'David Kim', lastTouch: '2 days ago' },
    { id: 'CUST-106', name: 'Quantum Cloud Systems', contact: 'Tasha Yar', email: 'tasha@quantumcloud.io', phone: '+1 (555) 102-3948', tier: 'Enterprise', status: 'Active', dealSize: 210000, stage: 'Closed Won', assignedTo: 'Sarah Jenkins', lastTouch: '5 hours ago' }
  ];

  const filteredCustomers = customersList.filter(c => 
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.contact?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.email?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e, targetStage) => {
    e.preventDefault();
    const customerId = e.dataTransfer.getData('text/plain');
    if (!customerId) return;

    const updated = customersList.map(c => {
      if (c.id === customerId) {
        return { ...c, stage: targetStage };
      }
      return c;
    });

    dispatch({ type: 'UPDATE_CUSTOMERS', payload: updated });
  };

  const handleDragStart = (e, customerId) => {
    e.dataTransfer.setData('text/plain', customerId);
  };

  const handleCreateCustomer = (e) => {
    e.preventDefault();
    const newCust = {
      id: `CUST-${Math.floor(100 + Math.random() * 900)}`,
      name: newCustomerForm.company,
      contact: newCustomerForm.name,
      email: newCustomerForm.email,
      phone: newCustomerForm.phone,
      tier: newCustomerForm.tier,
      status: newCustomerForm.status,
      dealSize: Number(newCustomerForm.dealSize),
      stage: newCustomerForm.stage,
      assignedTo: newCustomerForm.assignedTo,
      lastTouch: 'Just now'
    };

    const updated = [newCust, ...customersList];
    dispatch({ type: 'UPDATE_CUSTOMERS', payload: updated });
    setIsCustomerModalOpen(false);
    setNewCustomerForm({
      name: '',
      company: '',
      email: '',
      phone: '',
      tier: 'Enterprise',
      status: 'Lead',
      dealSize: 25000,
      stage: 'Lead',
      assignedTo: 'Sarah Jenkins'
    });
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Top Navigation Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <div className="flex items-center space-x-2">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-500/10 text-blue-400 border border-blue-500/20">
              Nexus OS 4.2
            </span>
            <span className="text-slate-400 text-sm">/</span>
            <span className="text-slate-200 font-medium text-sm">
              {activeTab === 'executive' ? 'Executive Command Center' : 'CRM & Customer Intelligence'}
            </span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-white mt-1">
            {activeTab === 'executive' ? 'Enterprise Intelligence & Financial Performance' : 'Customer Relationship Management'}
          </h1>
        </div>

        <div className="flex items-center space-x-3">
          <div className="bg-nexus-900 border border-slate-800 rounded-lg p-1 flex items-center">
            <button
              onClick={() => setActiveTab('executive')}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
                activeTab === 'executive'
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Executive Dashboard
            </button>
            <button
              onClick={() => setActiveTab('crm')}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
                activeTab === 'crm'
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              CRM & Sales Pipeline
            </button>
          </div>

          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="bg-nexus-900 border border-slate-800 text-slate-200 text-xs rounded-lg px-3 py-2 outline-none focus:border-blue-500"
          >
            <option>Q4 2024</option>
            <option>Q3 2024</option>
            <option>FY 2024</option>
            <option>Trailing 12 Months</option>
          </select>
        </div>
      </div>

      {/* MODULE A: EXECUTIVE COMMAND CENTER */}
      {activeTab === 'executive' && (
        <div className="space-y-6 animate-fadeIn">
          {/* Top KPI Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Total Revenue */}
            <div className="bg-nexus-900/80 border border-slate-800/80 rounded-xl p-5 relative overflow-hidden backdrop-blur-sm group hover:border-blue-500/50 transition-all">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full blur-2xl group-hover:bg-blue-500/10 transition-all"></div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">Total Revenue</span>
                <span className="p-2 rounded-lg bg-blue-500/10 text-blue-400 border border-blue-500/20">
                  <DollarSign className="w-4 h-4" />
                </span>
              </div>
              <div className="mt-3 flex items-baseline justify-between">
                <span className="text-2xl font-bold font-mono text-white">
                  ${(metrics.totalRevenue / 1000).toFixed(1)}k
                </span>
                <span className="flex items-center text-xs font-semibold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">
                  <ArrowUpRight className="w-3 h-3 mr-0.5" /> +18.4%
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-2">MRR: <strong className="text-slate-200">${(metrics.mrr).toLocaleString()}</strong> | ARR: <strong className="text-slate-200">${(metrics.arr / 1000).toFixed(0)}k</strong></p>
            </div>

            {/* Net Profit */}
            <div className="bg-nexus-900/80 border border-slate-800/80 rounded-xl p-5 relative overflow-hidden backdrop-blur-sm group hover:border-emerald-500/50 transition-all">
              <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-2xl group-hover:bg-emerald-500/10 transition-all"></div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">Net Profit & OpEx</span>
                <span className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  <TrendingUp className="w-4 h-4" />
                </span>
              </div>
              <div className="mt-3 flex items-baseline justify-between">
                <span className="text-2xl font-bold font-mono text-white">
                  ${(metrics.netProfit / 1000).toFixed(1)}k
                </span>
                <span className="flex items-center text-xs font-semibold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">
                  <ArrowUpRight className="w-3 h-3 mr-0.5" /> +24.1%
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-2">OpEx: <strong className="text-slate-200">${(metrics.operatingExpenses / 1000).toFixed(0)}k</strong></p>
            </div>

            {/* CAC & LTV */}
            <div className="bg-nexus-900/80 border border-slate-800/80 rounded-xl p-5 relative overflow-hidden backdrop-blur-sm group hover:border-indigo-500/50 transition-all">
              <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 rounded-full blur-2xl group-hover:bg-indigo-500/10 transition-all"></div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">CAC / LTV Ratio</span>
                <span className="p-2 rounded-lg bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                  <Users className="w-4 h-4" />
                </span>
              </div>
              <div className="mt-3 flex items-baseline justify-between">
                <span className="text-2xl font-bold font-mono text-white">
                  1 : 38.8
                </span>
                <span className="flex items-center text-xs font-semibold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">
                  Optimal
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-2">CAC: <strong className="text-slate-200">${metrics.cac}</strong> | LTV: <strong className="text-slate-200">${metrics.ltv}</strong></p>
            </div>

            {/* Business Health Score */}
            <div className="bg-nexus-900/80 border border-slate-800/80 rounded-xl p-5 relative overflow-hidden backdrop-blur-sm group hover:border-cyan-500/50 transition-all">
              <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/5 rounded-full blur-2xl group-hover:bg-cyan-500/10 transition-all"></div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">Business Health Score</span>
                <span className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                  <ShieldCheck className="w-4 h-4" />
                </span>
              </div>
              <div className="mt-3 flex items-baseline justify-between">
                <span className="text-2xl font-bold font-mono text-white">
                  {metrics.businessHealthScore} <span className="text-sm font-normal text-slate-400">/ 100</span>
                </span>
                <span className="flex items-center text-xs font-semibold text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded">
                  AAA Grade
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-2">Retention: <strong className="text-slate-200">{metrics.customerRetention}%</strong></p>
            </div>
          </div>

          {/* Secondary Metric Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="bg-nexus-900/50 border border-slate-800/60 rounded-lg p-3.5 flex items-center justify-between">
              <div>
                <p className="text-xs text-slate-400">Conversion Rate</p>
                <p className="text-lg font-bold font-mono text-white mt-0.5">{metrics.conversionRate}%</p>
              </div>
              <div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-400">
                <Target className="w-4 h-4" />
              </div>
            </div>

            <div className="bg-nexus-900/50 border border-slate-800/60 rounded-lg p-3.5 flex items-center justify-between">
              <div>
                <p className="text-xs text-slate-400">Employee Productivity</p>
                <p className="text-lg font-bold font-mono text-white mt-0.5">{metrics.employeeProductivity}%</p>
              </div>
              <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-400">
                <Activity className="w-4 h-4" />
              </div>
            </div>

            <div className="bg-nexus-900/50 border border-slate-800/60 rounded-lg p-3.5 flex items-center justify-between">
              <div>
                <p className="text-xs text-slate-400">Project Completion</p>
                <p className="text-lg font-bold font-mono text-white mt-0.5">{metrics.projectCompletionStats}%</p>
              </div>
              <div className="w-8 h-8 rounded-lg bg-purple-500/10 flex items-center justify-center text-purple-400">
                <Briefcase className="w-4 h-4" />
              </div>
            </div>

            <div className="bg-nexus-900/50 border border-slate-800/60 rounded-lg p-3.5 flex items-center justify-between">
              <div>
                <p className="text-xs text-slate-400">Outstanding Invoices</p>
                <p className="text-lg font-bold font-mono text-amber-400 mt-0.5">${(metrics.outstandingInvoices / 1000).toFixed(1)}k</p>
              </div>
              <div className="w-8 h-8 rounded-lg bg-amber-500/10 flex items-center justify-center text-amber-400">
                <FileText className="w-4 h-4" />
              </div>
            </div>
          </div>

          {/* Interactive Charts Section */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main Financial Area Chart */}
            <div className="lg:col-span-2 bg-nexus-900/80 border border-slate-800/80 rounded-xl p-5 flex flex-col justify-between">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-base font-semibold text-white">Revenue & Profit Forecasting</h3>
                  <p className="text-xs text-slate-400">Trailing 12 months financial performance trajectory</p>
                </div>
                <div className="flex items-center space-x-2 text-xs">
                  <span className="flex items-center text-slate-300"><span className="w-2.5 h-2.5 rounded-full bg-blue-500 inline-block mr-1"></span> Revenue</span>
                  <span className="flex items-center text-slate-300"><span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block mr-1"></span> Net Profit</span>
                </div>
              </div>

              <div className="h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={revenueTrendData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.4}/>
                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                      </linearGradient>
                      <linearGradient id="colorProf" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.4}/>
                        <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                    <XAxis dataKey="month" stroke="#64748b" fontSize={11} tickLine={false} />
                    <YAxis stroke="#64748b" fontSize={11} tickLine={false} tickFormatter={(v) => `$${v/1000}k`} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#0a0f1d', borderColor: '#334155', borderRadius: '8px', color: '#fff', fontSize: '12px' }}
                      formatter={(val) => [`$${val.toLocaleString()}`, '']}
                    />
                    <Area type="monotone" dataKey="revenue" stroke="#3b82f6" strokeWidth={2} fillOpacity={1} fill="url(#colorRev)" />
                    <Area type="monotone" dataKey="profit" stroke="#10b981" strokeWidth={2} fillOpacity={1} fill="url(#colorProf)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Department Performance */}
            <div className="bg-nexus-900/80 border border-slate-800/80 rounded-xl p-5 flex flex-col justify-between">
              <div>
                <h3 className="text-base font-semibold text-white">Department Performance</h3>
                <p className="text-xs text-slate-400 mb-4">Efficiency & operational scorecard</p>
              </div>

              <div className="space-y-3.5 my-auto">
                {departmentPerformanceData.map((dept, idx) => (
                  <div key={idx} className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="font-medium text-slate-200">{dept.name}</span>
                      <span className="font-mono text-emerald-400 font-semibold">{dept.score}% score</span>
                    </div>
                    <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-blue-500 to-emerald-400 rounded-full transition-all duration-500" 
                        style={{ width: `${dept.score}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-4 pt-3 border-t border-slate-800 flex justify-between items-center text-xs text-slate-400">
                <span>Total Budget Allocated</span>
                <span className="font-mono font-medium text-white">$400,000 / mo</span>
              </div>
            </div>
          </div>

          {/* Critical Alerts & Recent Activity Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Critical Alerts */}
            <div className="bg-nexus-900/80 border border-slate-800/80 rounded-xl p-5">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-2">
                  <div className="p-1.5 rounded-lg bg-amber-500/10 text-amber-400 border border-amber-500/20">
                    <AlertTriangle className="w-4 h-4" />
                  </div>
                  <h3 className="text-base font-semibold text-white">Critical System & Business Alerts</h3>
                </div>
                <span className="text-xs bg-amber-500/10 text-amber-400 border border-amber-500/20 px-2 py-0.5 rounded-full font-medium">
                  3 Active
                </span>
              </div>

              <div className="space-y-3">
                <div className="p-3.5 bg-nexus-850/60 border border-amber-500/20 rounded-lg flex items-start space-x-3">
                  <div className="p-1.5 bg-amber-500/10 rounded text-amber-400 mt-0.5">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h4 className="text-xs font-semibold text-white">Invoice Overdue: Acme Global Corp</h4>
                      <span className="text-[10px] text-amber-400 font-mono">2 hrs ago</span>
                    </div>
                    <p className="text-xs text-slate-400 mt-1">Invoice #INV-2024-089 for $14,500 is past the 30-day payment term limit.</p>
                  </div>
                </div>

                <div className="p-3.5 bg-nexus-850/60 border border-blue-500/20 rounded-lg flex items-start space-x-3">
                  <div className="p-1.5 bg-blue-500/10 rounded text-blue-400 mt-0.5">
                    <Layers className="w-4 h-4" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h4 className="text-xs font-semibold text-white">