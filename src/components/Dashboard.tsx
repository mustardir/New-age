import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '../lib/AuthContext';
import { 
  ArrowUpRight, 
  ArrowDownRight, 
  CreditCard, 
  PieChart as PieIcon, 
  TrendingUp, 
  Zap,
  MoreHorizontal,
  ChevronRight
} from 'lucide-react';
import { motion } from 'motion/react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';

const data = [
  { name: 'Mon', value: 4000 },
  { name: 'Tue', value: 3000 },
  { name: 'Wed', value: 2000 },
  { name: 'Thu', value: 2780 },
  { name: 'Fri', value: 1890 },
  { name: 'Sat', value: 2390 },
  { name: 'Sun', value: 3490 },
];

interface DashboardProps {
  onNavigate?: (view: string) => void;
}

export default function Dashboard({ onNavigate }: DashboardProps) {
  const { user } = useAuth();
  const firstName = user?.name?.split(' ')[0] || 'User';

  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-blue-900 p-8 text-white shadow-xl shadow-blue-900/10 mb-8">
         <div className="relative z-10 max-w-lg">
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-2">Good morning, {firstName}</h1>
            <p className="text-blue-100/80 text-sm md:text-base leading-relaxed">
               Your portfolio is currently optimized across 4 asset classes. Your AI trading assistant generated <span className="font-bold text-emerald-400">+$124.50</span> in yield while you were away.
            </p>
         </div>
         <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -mr-20 -mt-20" />
         <div className="absolute bottom-0 right-0 w-32 h-32 bg-blue-400/20 rounded-full blur-2xl mr-20 mb-10" />
      </div>

      {/* Top Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <Card 
            onClick={() => onNavigate?.('accounts')}
            className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm border-none cursor-pointer hover:shadow-md transition-shadow group"
          >
            <div className="flex justify-between items-start mb-4">
              <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Total Asset Value</div>
              <ArrowUpRight className="w-4 h-4 text-emerald-500 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </div>
            <div className="text-3xl font-bold text-slate-900 mb-1 tracking-tight">$248,592.40</div>
            <div className="flex items-center gap-2 mt-4">
              <span className="text-[10px] bg-emerald-100 text-emerald-700 font-bold px-2 py-0.5 rounded">+12.4% YTD</span>
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-tight">Market value refreshed</span>
            </div>
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <Card 
            onClick={() => onNavigate?.('trading')}
            className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm border-none cursor-pointer hover:shadow-md transition-shadow group"
          >
            <div className="flex justify-between items-start mb-4">
              <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Bot Net Performance</div>
              <span className="text-[10px] bg-emerald-100 text-emerald-700 font-bold px-2 py-0.5 rounded">Active</span>
            </div>
            <div className="text-3xl font-bold text-emerald-600 mb-1 tracking-tight">+$12,450.82</div>
            <div className="text-xs text-slate-400 flex items-center gap-1 mt-4">
              <CreditCard className="w-3 h-3" /> Trading with 1.25 BTC Liquidity
            </div>
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <Card className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm border-none">
            <div className="flex justify-between items-start mb-4">
              <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Available Liquidity</div>
              <span className="text-[10px] bg-slate-100 text-slate-600 font-bold px-2 py-0.5 rounded">Instant Access</span>
            </div>
            <div className="text-3xl font-bold text-slate-900 mb-1 tracking-tight">$42,122.18</div>
            <div className="text-xs text-slate-400 mt-4">Checking + Savings Combined</div>
          </Card>
        </motion.div>
      </div>

      {/* Main Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 bg-white border-none shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <div>
              <CardTitle className="text-sm font-bold uppercase tracking-widest text-slate-400">Yield Generation</CardTitle>
            </div>
            <Badge variant="outline" className="text-[10px] border-slate-100">LAST 7 DAYS</Badge>
          </CardHeader>
          <CardContent className="pt-4">
            <div className="h-[240px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data}>
                  <defs>
                    <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#0f172a" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="#0f172a" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis 
                    dataKey="name" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fontSize: 10, fill: '#64748b' }}
                  />
                  <YAxis 
                    hide 
                  />
                  <Tooltip 
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                    itemStyle={{ fontSize: '12px', fontWeight: 'bold' }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="value" 
                    stroke="#0f172a" 
                    strokeWidth={2}
                    fillOpacity={1} 
                    fill="url(#colorValue)" 
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Recent Transactions / Side Panel */}
        <Card className="bg-white border-none shadow-sm h-full">
          <CardHeader className="flex flex-row items-center justify-between border-b border-slate-50 pb-4">
            <CardTitle className="text-sm font-bold tracking-tight">Recent Activity</CardTitle>
            <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400">
               <MoreHorizontal className="w-4 h-4" />
            </Button>
          </CardHeader>
          <CardContent className="p-0">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="flex items-center justify-between p-4 border-b border-slate-50 hover:bg-slate-50 transition-colors cursor-pointer group">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-slate-100 flex items-center justify-center text-slate-500 group-hover:bg-blue-100 group-hover:text-blue-900 transition-colors">
                     {i % 2 === 0 ? <Zap className="w-4 h-4" /> : <TrendingUp className="w-4 h-4" />}
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-800">{i % 2 === 0 ? 'AI Optimization' : 'Market Execution'}</div>
                    <div className="text-[10px] text-slate-400 font-medium">Apr 24, 11:32 AM</div>
                  </div>
                </div>
                <div className={`text-xs font-bold ${i % 2 === 0 ? 'text-emerald-500' : 'text-slate-900'}`}>
                  {i % 2 === 0 ? '+$1.42' : '-$24.50'}
                </div>
              </div>
            ))}
            <button className="w-full py-3 text-[10px] font-bold text-blue-900 uppercase tracking-widest hover:bg-blue-50 transition-colors">
               View Full Ledger
            </button>
          </CardContent>
        </Card>
      </div>

      <div className="flex flex-col sm:flex-row items-center gap-4">
        <Button onClick={() => onNavigate?.('transfer')} className="flex-1 bg-slate-900 text-white py-6 rounded-lg font-bold text-sm shadow-md hover:bg-slate-800 h-auto">Transfer Funds</Button>
        <Button variant="outline" className="flex-1 bg-white border border-slate-200 text-slate-900 py-6 rounded-lg font-bold text-sm shadow-sm hover:bg-slate-50 h-auto">Pay Bills</Button>
        <Button onClick={() => onNavigate?.('crypto')} variant="outline" className="flex-1 bg-white border border-slate-200 text-slate-900 py-6 rounded-lg font-bold text-sm shadow-sm hover:bg-slate-50 h-auto">Buy Crypto</Button>
        <Button onClick={() => onNavigate?.('trading')} variant="outline" className="flex-1 bg-white border border-slate-200 text-slate-900 py-6 rounded-lg font-bold text-sm shadow-sm hover:bg-slate-50 h-auto">Manage Bot</Button>
      </div>
    </div>
  );
}
