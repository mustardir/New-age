import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  PieChart, 
  Settings, 
  ArrowLeftRight, 
  LogOut,
  ChevronLeft,
  Bell,
  Search,
  Zap,
  Menu,
  ShieldCheck,
  UserCheck,
  CreditCard,
  Bitcoin,
  TrendingUp,
  Bot,
  HelpCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useAuth } from './lib/AuthContext';
import Dashboard from './components/Dashboard';
import TradingBot from './components/TradingBot';
import Login from './components/Login';
import Register from './components/Register';
import KYCPage from './components/KYCPage';
import AccountsPage from './components/AccountsPage';
import TransferPage from './components/TransferPage';
import CryptoDashboard from './components/CryptoDashboard';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { TooltipProvider } from "@/components/ui/tooltip"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"

type View = 'dashboard' | 'accounts' | 'transfer' | 'crypto' | 'investments' | 'trading' | 'settings' | 'support';

export default function App() {
  const { user, loading, logout } = useAuth();
  const [activeView, setActiveView] = useState<View>('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');

  if (loading) return null;

  if (!user) {
    return authMode === 'login' 
      ? <Login onSwitch={() => setAuthMode('register')} /> 
      : <Register onSwitch={() => setAuthMode('login')} />;
  }

  if (user.kycStatus === 'PENDING') {
    return <KYCPage />;
  }

  const NavItem = ({ active, onClick, icon, label, collapsed, badge }: any) => (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all relative group ${
        active 
          ? 'bg-blue-900 text-white shadow-lg shadow-blue-900/20' 
          : 'text-slate-500 hover:bg-slate-100'
      }`}
    >
      <div className={`${active ? 'text-white' : 'text-slate-400 group-hover:text-slate-900'}`}>{icon}</div>
      {!collapsed && (
        <span className={`text-sm font-bold flex-1 text-left ${active ? 'text-white' : 'text-slate-600'}`}>{label}</span>
      )}
      {!collapsed && badge && (
        <Badge variant="secondary" className="text-[9px] h-4 px-1 bg-emerald-500 text-white border-none">{badge}</Badge>
      )}
      {collapsed && (
        <div className="absolute left-full ml-4 px-2 py-1 bg-slate-900 text-white text-[10px] rounded opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity z-50 whitespace-nowrap">
          {label}
        </div>
      )}
    </button>
  );

  return (
    <div className="flex h-screen bg-[#f8fafc]">
      {/* Sidebar */}
      <motion.aside 
        animate={{ width: isSidebarOpen ? 280 : 80 }}
        className="bg-white border-r border-slate-200 flex flex-col z-40"
      >
        <div className="h-16 flex items-center px-6 gap-3 border-b border-slate-50">
          <div className="w-8 h-8 bg-blue-900 rounded-lg flex items-center justify-center shrink-0">
             <ShieldCheck className="text-white w-5 h-5" />
          </div>
          {isSidebarOpen && <span className="text-xl font-bold tracking-tight whitespace-nowrap">QFX Finance</span>}
        </div>

        <nav className="flex-1 px-4 py-4 space-y-1 overflow-y-auto custom-scrollbar">
          <NavItem 
            active={activeView === 'dashboard'} 
            onClick={() => setActiveView('dashboard')} 
            icon={<LayoutDashboard />} 
            label="Dashboard" 
            collapsed={!isSidebarOpen}
          />
          <NavItem 
            active={activeView === 'accounts'} 
            onClick={() => setActiveView('accounts')} 
            icon={<CreditCard />} 
            label="Accounts" 
            collapsed={!isSidebarOpen}
          />
          <NavItem 
            active={activeView === 'transfer'} 
            onClick={() => setActiveView('transfer')} 
            icon={<ArrowLeftRight />} 
            label="Transfer" 
            collapsed={!isSidebarOpen}
          />
          <NavItem 
            active={activeView === 'crypto'} 
            onClick={() => setActiveView('crypto')} 
            icon={<Bitcoin />} 
            label="Crypto" 
            collapsed={!isSidebarOpen}
          />
          <NavItem 
            active={activeView === 'investments'} 
            onClick={() => setActiveView('investments')} 
            icon={<TrendingUp />} 
            label="Investments" 
            collapsed={!isSidebarOpen}
          />
          <NavItem 
            active={activeView === 'trading'} 
            onClick={() => setActiveView('trading')} 
            icon={<Bot />} 
            label="Trading Bot" 
            collapsed={!isSidebarOpen}
            badge="LIVE"
          />
          
          <div className="pt-6 pb-2">
             <div className={`text-[10px] uppercase tracking-widest text-slate-500 font-bold mb-2 px-3 transition-opacity ${isSidebarOpen ? 'opacity-100' : 'opacity-0'}`}>
                Support
             </div>
             <NavItem 
                active={activeView === 'settings'} 
                onClick={() => setActiveView('settings')} 
                icon={<Settings />} 
                label="Settings" 
                collapsed={!isSidebarOpen}
             />
             <NavItem 
                active={activeView === 'support'} 
                onClick={() => setActiveView('support')} 
                icon={<HelpCircle />} 
                label="Help & Support" 
                collapsed={!isSidebarOpen}
             />
          </div>
        </nav>

        <div className="p-4 border-t border-slate-50">
          <button 
            onClick={logout}
            className="w-full flex items-center gap-3 px-3 py-2 text-slate-500 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors group"
          >
            <LogOut className="w-5 h-5 text-slate-400 group-hover:text-rose-500" />
            {isSidebarOpen && <span className="text-sm font-bold">Sign Out</span>}
          </button>
        </div>
      </motion.aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Header */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 z-30">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-2 hover:bg-slate-50 rounded-lg text-slate-500 transition-colors"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="relative hidden md:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input 
                placeholder="Search assets, payments..."
                className="bg-slate-50 border border-slate-200 pl-10 pr-4 py-2 rounded-full text-sm w-64 focus:ring-2 focus:ring-blue-900/10 focus:border-blue-900 outline-none transition-all"
              />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-slate-50 rounded-lg text-slate-500 relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full border-2 border-white"></span>
            </button>
            <div className="h-8 w-[1px] bg-slate-200 mx-1"></div>
            <div className="flex items-center gap-3">
              <div className="text-right hidden sm:block">
                <div className="text-xs font-bold text-slate-900">{user.name}</div>
                <div className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">Elite Member</div>
              </div>
              <Avatar className="h-9 w-9 border-2 border-slate-50">
                <AvatarFallback className="bg-blue-900 text-white text-[10px] font-bold">
                  {user.name?.split(' ').map(n => n[0]).join('') || 'U'}
                </AvatarFallback>
              </Avatar>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <main className="flex-1 overflow-y-auto custom-scrollbar bg-[#fcfdfe]">
          <TooltipProvider>
            <motion.div
              key={activeView}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
            >
              <div className="max-w-6xl mx-auto px-8 py-8 pb-12">
                {activeView === 'dashboard' && <Dashboard onNavigate={(v) => setActiveView(v as View)} />}
                {activeView === 'accounts' && <AccountsPage />}
                {activeView === 'transfer' && <TransferPage onComplete={() => setActiveView('dashboard')} />}
                {activeView === 'trading' && <TradingBot />}
                {activeView === 'crypto' && <CryptoDashboard />}
                {activeView === 'investments' && (
                  <div className="h-[60vh] flex flex-col items-center justify-center text-center">
                    <TrendingUp className="w-16 h-16 text-slate-200 mb-4" />
                    <h2 className="text-2xl font-bold text-slate-900">Wealth Management</h2>
                    <p className="text-slate-500 max-w-sm mt-2">Personalized portfolios driven by quantitative AI models and risk-parity strategies.</p>
                  </div>
                )}
                {activeView === 'support' && (
                  <div className="h-[60vh] flex flex-col items-center justify-center text-center">
                    <HelpCircle className="w-16 h-16 text-slate-200 mb-4" />
                    <h2 className="text-2xl font-bold text-slate-900">Concierge Support</h2>
                    <p className="text-slate-500 max-w-sm mt-2">Our priority members have 24/7 access to dedicated wealth advisors.</p>
                  </div>
                )}
                {activeView === 'settings' && (
                   <div className="space-y-8">
                      <div className="flex justify-between items-center">
                        <h2 className="text-2xl font-bold text-slate-900 tracking-tight">System Settings</h2>
                        <Button className="bg-blue-900 h-10 font-bold">Save All Changes</Button>
                      </div>
                      <Card className="border-none shadow-sm">
                         <CardHeader>
                           <CardTitle className="text-sm font-bold uppercase tracking-widest text-slate-400">Security Preferences</CardTitle>
                         </CardHeader>
                         <CardContent className="space-y-6">
                            <div className="flex justify-between items-center py-4 border-b border-slate-50">
                               <div>
                                  <div className="text-sm font-bold text-slate-900">Multi-Factor Authentication</div>
                                  <div className="text-xs text-slate-500">Require an additional code for sensitive transactions</div>
                               </div>
                               <Badge className="bg-emerald-50 text-emerald-600 border-emerald-100">Enabled</Badge>
                            </div>
                            <div className="flex justify-between items-center py-4 border-b border-slate-50">
                               <div>
                                  <div className="text-sm font-bold text-slate-900">Biometric Login</div>
                                  <div className="text-xs text-slate-500">Use FaceID or Fingerprint to unlock your session</div>
                               </div>
                               <Button variant="ghost" className="text-[10px] font-bold text-blue-900">CONFIGURE</Button>
                            </div>
                         </CardContent>
                      </Card>
                   </div>
                )}
              </div>
            </motion.div>
          </TooltipProvider>
        </main>
      </div>
    </div>
  );
}
