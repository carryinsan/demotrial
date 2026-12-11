// src/App.jsx
import React, { useState, useEffect, Suspense, lazy } from 'react';
import { useNexusStore } from './store/nexusStore';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import CommandPalette from './components/CommandPalette';
import { Home, Users, Briefcase, DollarSign, Box, Users2, LifeBuoy, BarChart2, Settings } from 'lucide-react';

/**
 * Lazy load module components to keep the bundle size small.
 * Each module is expected to be a default export of a React component.
 */
const CommandCenter = lazy(() => import('./modules/CommandCenter'));
const CRM = lazy(() => import('./modules/CRM'));
const ProjectManagement = lazy(() => import('./modules/ProjectManagement'));
const Finance = lazy(() => import('./modules/Finance'));
const Inventory = lazy(() => import('./modules/Inventory'));
const HR = lazy(() => import('./modules/HR'));
const Support = lazy(() => import('./modules/Support'));
const BI = lazy(() => import('./modules/BI'));
const Automation = lazy(() => import('./modules/Automation'));
const Settings = lazy(() => import('./modules/Settings'));

/**
 * Define the navigation structure.
 * Each entry contains:
 *   - key: unique identifier used for navigation
 *   - name: display name
 *   - icon: Lucide icon component
 *   - component: lazy loaded component
 *   - roles: array of roles that can access this module
 */
const NAV_ITEMS = [
  {
    key: 'CommandCenter',
    name: 'Command Center',
    icon: Home,
    component: CommandCenter,
    roles: ['SuperAdmin', 'CompanyAdmin', 'FinanceManager', 'SalesManager', 'ProjectManager', 'HRManager', 'Employee'],
  },
  {
    key: 'CRM',
    name: 'CRM',
    icon: Users,
    component: CRM,
    roles: ['SuperAdmin', 'CompanyAdmin', 'SalesManager', 'Employee'],
  },
  {
    key: 'ProjectManagement',
    name: 'Projects',
    icon: Briefcase,
    component: ProjectManagement,
    roles: ['SuperAdmin', 'CompanyAdmin', 'ProjectManager', 'Employee'],
  },
  {
    key: 'Finance',
    name: 'Finance',
    icon: DollarSign,
    component: Finance,
    roles: ['SuperAdmin', 'CompanyAdmin', 'FinanceManager'],
  },
  {
    key: 'Inventory',
    name: 'Inventory',
    icon: Box,
    component: Inventory,
    roles: ['SuperAdmin', 'CompanyAdmin', 'FinanceManager'],
  },
  {
    key: 'HR',
    name: 'HR',
    icon: Users2,
    component: HR,
    roles: ['SuperAdmin', 'CompanyAdmin', 'HRManager'],
  },
  {
    key: 'Support',
    name: 'Support',
    icon: LifeBuoy,
    component: Support,
    roles: ['SuperAdmin', 'CompanyAdmin', 'SupportTeam'],
  },
  {
    key: 'BI',
    name: 'BI',
    icon: BarChart2,
    component: BI,
    roles: ['SuperAdmin', 'CompanyAdmin', 'Analytics'],
  },
  {
    key: 'Automation',
    name: 'Automation',
    icon: Settings,
    component: Automation,
    roles: ['SuperAdmin', 'CompanyAdmin', 'Automation'],
  },
  {
    key: 'Settings',
    name: 'Settings',
    icon: Settings,
    component: Settings,
    roles: ['SuperAdmin', 'CompanyAdmin'],
  },
];

/**
 * Main application shell.
 * Handles layout, navigation, command palette, and role-based access control.
 */
export default function App() {
  const { user } = useNexusStore(); // Assume user object contains role property
  const [currentModule, setCurrentModule] = useState('CommandCenter');
  const [isPaletteOpen, setPaletteOpen] = useState(false);

  // Keyboard shortcuts for command palette (Ctrl+K / Cmd+K)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
      if (e.key === 'Escape' && isPaletteOpen) {
        setPaletteOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isPaletteOpen]);

  // Filter navigation items based on user role
  const accessibleItems = NAV_ITEMS.filter((item) => item.roles.includes(user?.role));

  // Resolve the component for the current module
  const CurrentComponent = NAV_ITEMS.find((i) => i.key === currentModule)?.component || (() => <div>Module not found</div>);

  return (
    <div className="flex h-screen overflow-hidden bg-nexus-950 text-slate-100">
      {/* Sidebar */}
      <Sidebar
        items={accessibleItems}
        current={currentModule}
        onNavigate={setCurrentModule}
      />

      {/* Main content area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <Header onCommandPaletteToggle={() => setPaletteOpen((prev) => !prev)} />

        {/* Content */}
        <main className="flex-1 overflow-y-auto p-4">
          <Suspense fallback={<div className="text-center text-gray-400">Loading module...</div>}>
            <CurrentComponent />
          </Suspense>
        </main>
      </div>

      {/* Command Palette */}
      {isPaletteOpen && (
        <CommandPalette
          items={accessibleItems}
          onNavigate={(key) => {
            setCurrentModule(key);
            setPaletteOpen(false);
          }}
          onClose={() => setPaletteOpen(false)}
        />
      )}
    </div>
  );
}