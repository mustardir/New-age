import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Play, 
  Pause, 
  Settings2, 
  TrendingUp, 
  Activity, 
  Zap,
  Info,
  History,
  Bot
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
  { time: '00:00', profit: 0 },
  { time: '04:00', profit: 45 },
  { time: '08:00', profit: 32 },
  { time: '12:00', profit: 89 },
  { time: '16:00', profit: 124 },
  { time: '20:00', profit: 110 },
  { time: '23:59', profit: 145 },
];

export default function TradingBot() {
  const [isActive, setIsActive] = useState(true);

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
           <div className="flex items-center gap-2 mb-1">
              <h1 className="text-3xl font-bold text-slate-900 tracking-tight">AI Quant Bot</h1>
              <Badge variant="secondary" className="bg-emerald-50 text-emerald-600 border-none text-[10px] font-bold">V4.2 STABLE</Badge>
           </div>
           <p className="text-slate-500 font-medium tracking-tight">Automated risk-parity execution across institutional markets.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="bg-white border-slate-200">
            <Settings2 className="w-4 h-4 mr-2" />
            Strategy Settings
          </Button>
          <Button 
            onClick={() => setIsActive(!isActive)}
            className={`${isActive ? 'bg-rose-500 hover:bg-rose-600' : 'bg-emerald-600 hover:bg-emerald-700'} text-white font-bold px-8`}
          >
            {isActive ? <><Pause className="w-4 h-4 mr-2" /> STOP BOT</> : <><Play className="w-4 h-4 mr-2" /> START BOT</>}
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
         <Card className="p-4 bg-white border-none shadow-sm flex flex-col justify-between">
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Total Profits</div>
            <div className="text-2xl font-bold text-emerald-600">+$12,450.82</div>
            <div className="text-[10px] text-emerald-500 font-bold mt-2 flex items-center">
               <TrendingUp className="w-3 h-3 mr-1" /> +14.2% Monthly
            </div>
         </Card>
         <Card className="p-4 bg-white border-none shadow-sm flex flex-col justify-between">
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Total Trades</div>
            <div className="text-2xl font-bold text-slate-900">1,482</div>
            <div className="text-[10px] text-slate-400 font-bold mt-2">97.8% Success Rate</div>
         </Card>
         <Card className="p-4 bg-white border-none shadow-sm flex flex-col justify-between">
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">AI Logic Load</div>
            <div className="text-2xl font-bold text-slate-900">14%</div>
            <div className="text-[10px] text-slate-400 font-bold mt-2">Latency: 2ms</div>
         </Card>
         <Card className="p-4 bg-slate-900 text-white border-none shadow-sm flex flex-col justify-between">
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Market Sentiment</div>
            <div className="text-2xl font-bold text-blue-400">Moderately Bullish</div>
            <div className="text-[10px] text-blue-300 font-bold mt-2">Confidence Level: 84%</div>
         </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
         <Card className="lg:col-span-2 bg-white border-none shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between">
               <div>
                  <CardTitle className="text-sm font-bold tracking-widest text-slate-400 uppercase">Performance Visualization</CardTitle>
                  <CardDescription className="text-blue-900 font-medium">Real-time profit tracking (Past 24h)</CardDescription>
               </div>
               <div className="flex gap-1">
                  <div className="w-2 h-2 rounded-full bg-blue-900" />
                  <div className="w-2 h-2 rounded-full bg-blue-200" />
               </div>
            </CardHeader>
            <CardContent>
               <div className="h-[300px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                     <AreaChart data={data}>
                        <defs>
                           <linearGradient id="profitColor" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#10b981" stopOpacity={0.1}/>
                              <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                           </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                        <XAxis 
                           dataKey="time" 
                           axisLine={false} 
                           tickLine={false} 
                           tick={{ fontSize: 10, fill: '#64748b' }}
                        />
                        <YAxis 
                           axisLine={false} 
                           tickLine={false} 
                           tick={{ fontSize: 10, fill: '#64748b' }}
                           tickFormatter={(val) => `$${val}`}
                        />
                        <Tooltip 
                           contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                        />
                        <Area 
                           type="monotone" 
                           dataKey="profit" 
                           stroke="#10b981" 
                           strokeWidth={3}
                           fillOpacity={1} 
                           fill="url(#profitColor)" 
                        />
                     </AreaChart>
                  </ResponsiveContainer>
               </div>
            </CardContent>
         </Card>

         <div className="space-y-6">
            <Card className="bg-white border-none shadow-sm">
               <CardHeader>
                  <CardTitle className="text-xs font-bold uppercase tracking-widest text-slate-400">Current Strategy</CardTitle>
               </CardHeader>
               <CardContent className="space-y-4">
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
                     <div className="flex items-start gap-3">
                        <div className="w-8 h-8 rounded-lg bg-blue-900 flex items-center justify-center text-white shrink-0">
                           <Bot className="w-4 h-4" />
                        </div>
                        <div>
                           <div className="text-sm font-bold text-slate-900">Grid Neutral Arbitrage</div>
                           <p className="text-xs text-slate-500 mt-1 leading-relaxed">Capturing minor price inefficiencies across 14 major exchanges simultaneously.</p>
                        </div>
                     </div>
                  </div>
                  <div className="flex justify-between items-center px-1">
                     <span className="text-xs text-slate-500 font-medium">Risk Level</span>
                     <Badge variant="outline" className="text-[10px] text-amber-600 bg-amber-50 border-amber-100">MODERATE</Badge>
                  </div>
                  <div className="flex justify-between items-center px-1">
                     <span className="text-xs text-slate-500 font-medium">Max Drawdown</span>
                     <span className="text-xs font-bold text-slate-900">2.4%</span>
                  </div>
               </CardContent>
            </Card>

            <Card className="bg-blue-900 text-white p-5 rounded-xl">
               <div className="flex items-center gap-3 mb-4">
                  <Zap className="text-yellow-400 w-5 h-5 fill-yellow-400" />
                  <div className="font-bold text-sm">Turbo Executions</div>
               </div>
               <p className="text-xs text-blue-100 leading-relaxed opacity-80 mb-4">
                  Your strategy is currently utilizing low-latency server colocated with institutional nodes for sub-millisecond execution.
               </p>
               <div className="flex justify-between items-center">
                  <span className="text-[9px] font-bold uppercase tracking-widest opacity-60">Status</span>
                  <span className="text-[9px] font-bold uppercase tracking-widest bg-white/10 px-2 py-1 rounded">Optimized</span>
               </div>
            </Card>
         </div>
      </div>
    </div>
  );
}
