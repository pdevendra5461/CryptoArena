import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from '../components/layout/Sidebar';
import { Navbar } from '../components/layout/Navbar';
import { CommandMenu } from '../components/layout/CommandMenu';
import { MobileNav } from '../components/layout/MobileNav';
import { ToastContainer } from '../components/ui/Toast';

export const DashboardLayout = () => {
  const [commandMenuOpen, setCommandMenuOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50 dark:bg-[#0B1220] text-slate-900 dark:text-slate-100">
      {/* Desktop Sidebar */}
      <Sidebar />

      {/* Main Content Viewport */}
      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        {/* Top Navbar */}
        <Navbar
          onOpenCommandMenu={() => setCommandMenuOpen(true)}
          onOpenMobileNav={() => setMobileNavOpen(true)}
        />

        {/* Page Viewport Outlet */}
        <main className="flex-1 p-4 md:p-6 max-w-7xl w-full mx-auto space-y-6">
          <Outlet />
        </main>
      </div>

      {/* Overlays & Modals */}
      <CommandMenu isOpen={commandMenuOpen} onClose={() => setCommandMenuOpen(false)} />
      <MobileNav isOpen={mobileNavOpen} onClose={() => setMobileNavOpen(false)} />
      <ToastContainer />
    </div>
  );
};
