(function () {
    'use strict';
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
        currentModule: 'executive',
        commandPaletteOpen: false,
        notificationDrawerOpen: false,
        activeModal: null,
        toastContainer: [],
        notifications: [],
        metrics: { totalRevenue: 14250000 },
        customers: [],
        deals: [],
        projects: [],
        tasks: [],
        invoices: [],
        inventory: [],
        employees: [],
        tickets: [],
        workflows: []
    };
    class Store {
        constructor() {
            this.state = DEFAULT_STATE;
        }
        getState() { return this.state; }
        dispatch(action) {
            console.log('[Nexus Action]', action.type);
        }
    }
    window.nexusStore = new Store();
    document.addEventListener('DOMContentLoaded', () => {
        const root = document.getElementById('app') || document.getElementById('app-root');
        if (root) {
            root.innerHTML = `
                <div class="nexus-shell" style="display:flex;height:100vh;background:#0f172a;color:#f8fafc;font-family:system-ui,-apple-system,sans-serif;">
                    <aside style="width:260px;background:#1e293b;border-right:1px solid #334155;display:flex;flex-direction:column;">
                        <div style="padding:20px;font-size:18px;font-weight:bold;color:#38bdf8;display:flex;align-items:center;gap:10px;">
                            <span>NEXUS OS</span>
                        </div>
                        <nav style="flex:1;padding:10px 0;">
                            <a href="#" style="display:block;padding:12px 20px;color:#cbd5e1;text-decoration:none;background:#334155;">Executive Dashboard</a>
                            <a href="#" style="display:block;padding:12px 20px;color:#94a3b8;text-decoration:none;">Customers & CRM</a>
                            <a href="#" style="display:block;padding:12px 20px;color:#94a3b8;text-decoration:none;">Projects & Tasks</a>
                            <a href="#" style="display:block;padding:12px 20px;color:#94a3b8;text-decoration:none;">Financials</a>
                            <a href="#" style="display:block;padding:12px 20px;color:#94a3b8;text-decoration:none;">Terminal & AI</a>
                        </nav>
                    </aside>
                    <main style="flex:1;display:flex;flex-direction:column;overflow:hidden;">
                        <header style="height:64px;background:#1e293b;border-bottom:1px solid #334155;display:flex;align-items:center;justify-content:space-between;padding:0 24px;">
                            <h2 id="dashboard-title" style="font-size:18px;font-weight:600;">Executive Control Center</h2>
                            <div style="display:flex;align-items:center;gap:12px;">
                                <span style="background:#059669;color:#fff;padding:4px 10px;border-radius:12px;font-size:12px;">Online</span>
                                <span style="font-size:14px;color:#cbd5e1;">Victoria Sterling</span>
                            </div>
                        </header>
                        <div id="dashboard" style="flex:1;overflow-y:auto;padding:24px;">
                            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:20px;margin-bottom:24px;">
                                <div style="background:#1e293b;padding:20px;border-radius:8px;border:1px solid #334155;">
                                    <h4 style="color:#94a3b8;font-size:14px;">Total Revenue</h4>
                                    <p style="font-size:24px;font-weight:bold;color:#38bdf8;margin-top:8px;">$14,250,000</p>
                                </div>
                                <div style="background:#1e293b;padding:20px;border-radius:8px;border:1px solid #334155;">
                                    <h4 style="color:#94a3b8;font-size:14px;">Active Workspaces</h4>
                                    <p style="font-size:24px;font-weight:bold;color:#34d399;margin-top:8px;">24 Operational</p>
                                </div>
                                <div style="background:#1e293b;padding:20px;border-radius:8px;border:1px solid #334155;">
                                    <h4 style="color:#94a3b8;font-size:14px;">System Health</h4>
                                    <p style="font-size:24px;font-weight:bold;color:#a78bfa;margin-top:8px;">99.98%</p>
                                </div>
                            </div>
                            <div id="terminal" style="background:#090d16;padding:16px;border-radius:8px;border:1px solid #1e293b;font-family:monospace;font-size:13px;color:#38bdf8;margin-top:20px;">
                                <div>NEXUS Enterprise OS [Version 1.0.0-PROD]</div>
                                <div style="color:#94a3b8;">Type 'help' or click commands in command palette. System ready.</div>
                            </div>
                        </div>
                        <footer id="status-bar" style="height:36px;background:#1e293b;border-top:1px solid #334155;display:flex;align-items:center;padding:0 24px;font-size:12px;color:#94a3b8;">
                            <span>Status: Connected to Global Mesh</span>
                        </footer>
                    </main>
                </div>
            `;
        }
    });
})();