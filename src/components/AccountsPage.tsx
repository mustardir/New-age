import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Search, 
  Filter, 
  Download, 
  ChevronRight, 
  CreditCard, 
  ArrowUpRight, 
  ArrowDownLeft,
  MoreVertical,
  Calendar,
  DollarSign
} from 'lucide-react';
import { motion } from 'motion/react';

const accounts = [
  { id: '1', name: 'Total Checking', number: '****1234', balance: 12400.12, type: 'Checking' },
  { id: '2', name: 'Savings Plus', number: '****5678', balance: 84122.18, type: 'Savings' },
  { id: '3', name: 'Sapphire Preferred', number: '****9012', balance: -2450.00, type: 'Credit Card', limit: 15000 },
];

const transactions = [
  { id: 't1', date: '2024-04-25', description: 'Amazon.com Web Services', category: 'Shopping', amount: -64.20, status: 'Completed' },
  { id: 't2', date: '2024-04-24', description: 'Institutional Yield Distribution', category: 'Investment', amount: 450.82, status: 'Completed' },
  { id: 't3', date: '2024-04-24', description: 'Whole Foods Market', category: 'Food & Dining', amount: -128.50, status: 'Completed' },
  { id: 't4', date: '2024-04-23', description: 'Wire Transfer Incoming', category: 'Transfer', amount: 5000.00, status: 'Completed' },
  { id: 't5', date: '2024-04-22', description: 'Starbucks Coffee', category: 'Food & Dining', amount: -12.40, status: 'Completed' },
  { id: 't6', date: '2024-04-21', description: 'Verizon Wireless', category: 'Bills', amount: -115.00, status: 'Pending' },
];

export default function AccountsPage() {
  const [selectedAccount, setSelectedAccount] = useState(accounts[0]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Account Portfolio</h1>
          <p className="text-slate-500 font-medium">Manage your checking, savings, and credit accounts.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="bg-white border-slate-200">
            <Download className="w-4 h-4 mr-2" />
            Statements
          </Button>
          <Button className="bg-slate-900 hover:bg-slate-800 text-white">
            Open New Account
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Account List Sidebar */}
        <div className="lg:col-span-4 space-y-4">
          <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-1">Active Accounts</div>
          {accounts.map((acc) => (
            <motion.div
              key={acc.id}
              whileHover={{ x: 4 }}
              onClick={() => setSelectedAccount(acc)}
              className={`p-4 rounded-xl border cursor-pointer transition-all ${
                selectedAccount.id === acc.id 
                  ? 'bg-blue-900 text-white border-blue-900 shadow-lg shadow-blue-900/20' 
                  : 'bg-white border-slate-200 text-slate-900 hover:border-blue-900/30'
              }`}
            >
              <div className="flex justify-between items-start mb-2">
                <span className={`text-[10px] font-bold uppercase tracking-wider ${selectedAccount.id === acc.id ? 'text-blue-200' : 'text-slate-500'}`}>
                  {acc.type}
                </span>
                <ChevronRight className={`w-4 h-4 ${selectedAccount.id === acc.id ? 'text-blue-300' : 'text-slate-300'}`} />
              </div>
              <div className="font-bold mb-1">{acc.name}</div>
              <div className={`text-xs mb-3 font-mono ${selectedAccount.id === acc.id ? 'text-blue-100' : 'text-slate-400'}`}>{acc.number}</div>
              <div className="text-xl font-bold">
                ${acc.balance.toLocaleString(undefined, { minimumFractionDigits: 2 })}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Account Details & History */}
        <div className="lg:col-span-8 space-y-6">
          <Card className="border-none shadow-sm bg-white overflow-hidden">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
              <div>
                <h3 className="font-bold text-slate-900 text-lg">Activity for {selectedAccount.name}</h3>
                <div className="text-xs text-slate-500 font-mono italic">{selectedAccount.number}</div>
              </div>
              <div className="flex items-center gap-2">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3 h-3 text-slate-400" />
                  <input 
                    className="bg-white border border-slate-200 pl-8 pr-4 py-1.5 rounded-md text-xs focus:ring-1 focus:ring-blue-900 outline-none w-48"
                    placeholder="Search activity..."
                  />
                </div>
                <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400">
                  <Filter className="w-4 h-4" />
                </Button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-[#fcfdfe] border-b border-slate-100">
                  <tr>
                    <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider">Date</th>
                    <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider">Description</th>
                    <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider text-right">Amount</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {transactions.map((tx) => (
                    <tr key={tx.id} className="hover:bg-slate-50/50 transition-colors cursor-pointer group">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-xs font-medium text-slate-900">{tx.date}</div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className={`w-8 h-8 rounded shrink-0 flex items-center justify-center ${tx.amount < 0 ? 'bg-slate-100 text-slate-500' : 'bg-emerald-50 text-emerald-600'}`}>
                            {tx.amount < 0 ? <ArrowDownLeft className="w-4 h-4" /> : <ArrowUpRight className="w-4 h-4" />}
                          </div>
                          <div>
                            <div className="text-xs font-bold text-slate-900 group-hover:text-blue-900 transition-colors">{tx.description}</div>
                            <div className="text-[10px] text-slate-400 uppercase font-medium">{tx.category}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-right whitespace-nowrap">
                        <div className={`text-sm font-bold font-mono ${tx.amount < 0 ? 'text-slate-900' : 'text-emerald-600'}`}>
                          {tx.amount < 0 ? '-' : '+'}${Math.abs(tx.amount).toFixed(2)}
                        </div>
                        {tx.status === 'Pending' && (
                          <span className="text-[9px] font-bold text-amber-600 bg-amber-50 px-1.5 py-0.5 rounded ml-auto block w-fit">PENDING</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            
            <div className="p-4 border-t border-slate-50 text-center">
              <Button variant="ghost" className="text-xs text-blue-900 font-bold hover:bg-blue-50">
                Load more transactions
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
