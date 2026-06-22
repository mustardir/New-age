import React, { useState, useEffect } from 'react';
import { useAccount, useBalance, useDisconnect, useChainId, useSwitchChain } from 'wagmi';
import { useWeb3Modal } from '@web3modal/wagmi/react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Wallet, 
  ArrowUpRight, 
  ArrowDownRight, 
  RefreshCw, 
  Send, 
  ArrowLeftRight, 
  Plus, 
  ExternalLink,
  ChevronDown,
  PieChart as PieIcon,
  ShieldCheck,
  Globe,
  Coins
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  PieChart as RePieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer
} from 'recharts';

const ASSETS = [
  { id: 'ethereum', symbol: 'ETH', name: 'Ethereum', icon: 'https://assets.coingecko.com/coins/images/279/small/ethereum.png' },
  { id: 'bitcoin', symbol: 'WBTC', name: 'Wrapped Bitcoin', icon: 'https://assets.coingecko.com/coins/images/3139/small/wrapped_bitcoin.png' },
  { id: 'usd-coin', symbol: 'USDC', name: 'USD Coin', icon: 'https://assets.coingecko.com/coins/images/6319/small/USD_Coin_icon.png' },
  { id: 'tether', symbol: 'USDT', name: 'Tether', icon: 'https://assets.coingecko.com/coins/images/325/small/tether.png' },
  { id: 'chainlink', symbol: 'LINK', name: 'Chainlink', icon: 'https://assets.coingecko.com/coins/images/877/small/chainlink.png' },
  { id: 'uniswap', symbol: 'UNI', name: 'Uniswap', icon: 'https://assets.coingecko.com/coins/images/12559/small/uniswap-uni.png' },
  { id: 'matic-network', symbol: 'MATIC', name: 'Polygon', icon: 'https://assets.coingecko.com/coins/images/4713/small/matic-token_2x.png' },
];

const COLORS = ['#0b4f9c', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#3b82f6', '#14b8a6'];

export default function CryptoDashboard() {
  const { address, isConnected, isConnecting } = useAccount();
  const { disconnect } = useDisconnect();
  const { open } = useWeb3Modal();
  const chainId = useChainId();
  const { chains, switchChain } = useSwitchChain();
  const { data: balanceData } = useBalance({ address });

  const [prices, setPrices] = useState<Record<string, { usd: number, usd_24h_change: number }>>({});
  const [loadingPrices, setLoadingPrices] = useState(true);
  const [activeTab, setActiveTab] = useState<'overview' | 'trade' | 'send'>('overview');

  useEffect(() => {
    const fetchPrices = async () => {
      try {
        const res = await fetch('/api/crypto/prices');
        const data = await res.json();
        if (Object.keys(data).length > 0) {
          setPrices(data);
        }
      } catch (e) {
        console.error('Failed to fetch prices from server', e);
      } finally {
        setLoadingPrices(false);
      }
    };

    fetchPrices();
    const interval = setInterval(fetchPrices, 30000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const jitterInterval = setInterval(() => {
      setPrices(prev => {
        const newPrices = { ...prev };
        Object.keys(newPrices).forEach(id => {
          if (newPrices[id]) {
            const jitter = 1 + (Math.random() * 0.0004 - 0.0002);
            newPrices[id] = {
              ...newPrices[id],
              usd: newPrices[id].usd * jitter
            };
          }
        });
        return newPrices;
      });
    }, 3000);
    return () => clearInterval(jitterInterval);
  }, []);

  const totalValue = ASSETS.reduce((acc, asset) => {
    const price = prices[asset.id]?.usd || 0;
    const balance = asset.symbol === 'ETH' ? 2.45 : asset.symbol === 'USDC' ? 1200 : 0;
    return acc + (balance * price);
  }, 0);

  const pieData = ASSETS.map((asset, i) => ({
    name: asset.symbol,
    value: asset.symbol === 'ETH' ? 2.45 * (prices['ethereum']?.usd || 0) : asset.symbol === 'USDC' ? 1200 : 0,
  })).filter(d => d.value > 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Digital Assets</h1>
          <p className="text-slate-500 font-medium">Institutional custody and multi-chain trading.</p>
        </div>
        
        <AnimatePresence mode="wait">
          {!isConnected ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
            >
              <Button 
                onClick={() => open()}
                disabled={isConnecting}
                className="bg-gradient-to-r from-blue-700 to-blue-900 hover:from-blue-800 hover:to-blue-950 text-white font-bold h-12 px-8 rounded-xl shadow-lg shadow-blue-900/20"
              >
                {isConnecting ? 'CONNECTING...' : 'CONNECT WALLET'}
              </Button>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex items-center gap-3"
            >
              <div className="flex flex-col items-end mr-4">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-emerald-500" />
                  <span className="text-xs font-bold text-emerald-600 uppercase tracking-widest">Secure Connection</span>
                </div>
                <div className="text-[10px] text-slate-400 font-mono mt-1">{address?.slice(0, 6)}...{address?.slice(-4)}</div>
              </div>
              
              <div className="flex flex-col gap-2">
                <Button 
                  variant="outline" 
                  onClick={() => open({ view: 'Networks' })}
                  className="bg-white border-slate-200 h-10 px-4 flex items-center gap-2 text-xs font-bold"
                >
                  <Globe className="w-3.5 h-3.5" />
                  {chains.find(c => c.id === chainId)?.name || 'Switch Network'}
                  <ChevronDown className="w-3 h-3 ml-1 opacity-50" />
                </Button>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  onClick={() => disconnect()}
                  className="h-6 text-[10px] font-bold text-rose-500 hover:text-rose-600 hover:bg-rose-50 p-0 text-right"
                >
                  DISCONNECT
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 space-y-6">
          <Card className="border-none shadow-sm bg-white overflow-hidden">
            <div className="p-8 flex flex-col md:flex-row justify-between items-center gap-8">
              <div className="flex-1 w-full">
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-2">Total Crypto Balance</div>
                <div className="text-4xl font-bold text-slate-900 tracking-tight mb-2">
                  ${totalValue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-emerald-600 flex items-center">
                    <ArrowUpRight className="w-4 h-4 mr-0.5" />
                    +4.28%
                  </span>
                  <span className="text-xs text-slate-400">Last 24 hours</span>
                </div>
                <div className="grid grid-cols-2 gap-4 mt-8">
                   <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
                     <div className="text-[10px] text-slate-400 font-bold uppercase mb-1">On-Chain Wallet</div>
                     <div className="text-sm font-bold">{balanceData?.formatted.slice(0, 6)} {balanceData?.symbol}</div>
                   </div>
                   <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
                     <div className="text-[10px] text-slate-400 font-bold uppercase mb-1">Avg. Yield (APY)</div>
                     <div className="text-sm font-bold text-blue-900">12.4%</div>
                   </div>
                </div>
              </div>

              <div className="w-full md:w-48 h-48 flex items-center justify-center relative">
                <ResponsiveContainer width="100%" height="100%">
                  <RePieChart>
                    <Pie
                      data={pieData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {pieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </RePieChart>
                </ResponsiveContainer>
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                  <PieIcon className="w-6 h-6 text-slate-200 mb-1" />
                  <span className="text-[10px] font-bold text-slate-400 uppercase">Allocation</span>
                </div>
              </div>
            </div>
          </Card>

          <Card className="border-none shadow-sm bg-white overflow-hidden">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
              <h3 className="font-bold text-slate-900">Supported Assets</h3>
              <div className="flex items-center gap-2 text-[10px] text-slate-400 font-bold uppercase tracking-widest">
                <RefreshCw className={`w-3 h-3 ${loadingPrices ? 'animate-spin' : ''}`} />
                Real-time Data
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-[#fcfdfe] border-b border-slate-100 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  <tr>
                    <th className="px-6 py-4">Asset</th>
                    <th className="px-6 py-4">Price</th>
                    <th className="px-6 py-4">24h Change</th>
                    <th className="px-6 py-4 text-right">Balance</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {ASSETS.map((asset) => {
                    const priceData = prices[asset.id];
                    const price = priceData?.usd || 0;
                    const change = priceData?.usd_24h_change || 0;
                    const balance = asset.symbol === 'ETH' ? 2.45 : asset.symbol === 'USDC' ? 1200 : 0;

                    return (
                      <tr key={asset.id} className="hover:bg-slate-50 transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <img src={asset.icon} alt={asset.name} className="w-8 h-8 rounded-full" />
                            <div>
                              <div className="text-sm font-bold text-slate-900">{asset.name}</div>
                              <div className="text-[10px] text-slate-400 font-mono">{asset.symbol}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="text-sm font-bold">${price.toLocaleString(undefined, { minimumFractionDigits: 2 })}</div>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`text-xs font-bold flex items-center ${change >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
                            {change >= 0 ? <ArrowUpRight className="w-3 h-3 mr-0.5" /> : <ArrowDownRight className="w-3 h-3 mr-0.5" />}
                            {Math.abs(change).toFixed(2)}%
                          </span>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <div className="text-sm font-bold">{balance.toLocaleString()} {asset.symbol}</div>
                          <div className="text-[10px] text-slate-400">${(balance * price).toLocaleString(undefined, { minimumFractionDigits: 2 })}</div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </Card>
        </div>

        <div className="lg:col-span-4 space-y-6">
          <Card className="border-none shadow-sm bg-white overflow-hidden">
             <div className="flex">
               <button 
                onClick={() => setActiveTab('overview')}
                className={`flex-1 py-4 text-xs font-bold uppercase tracking-widest border-b-2 transition-all ${activeTab === 'overview' ? 'border-blue-900 text-blue-900 bg-blue-50/20' : 'border-transparent text-slate-400 hover:text-slate-600'}`}
               >Quick Buy</button>
               <button 
                onClick={() => setActiveTab('send')}
                className={`flex-1 py-4 text-xs font-bold uppercase tracking-widest border-b-2 transition-all ${activeTab === 'send' ? 'border-blue-900 text-blue-900 bg-blue-50/20' : 'border-transparent text-slate-400 hover:text-slate-600'}`}
               >Send</button>
             </div>
             <div className="p-6">
               <AnimatePresence mode="wait">
                 {activeTab === 'overview' && (
                   <motion.div key="buy" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
                     <div className="space-y-4">
                        <div className="flex justify-between items-center text-[10px] font-bold text-slate-400 uppercase">
                          <span>Pay with Balance</span>
                          <span className="text-blue-900">$12,400.12</span>
                        </div>
                        <div className="relative">
                          <input className="w-full bg-slate-50 border border-slate-100 p-4 rounded-xl text-2xl font-bold outline-none" placeholder="0.00" type="number" />
                          <div className="absolute right-4 top-1/2 -translate-y-1/2 p-1.5 bg-white border border-slate-100 rounded-lg text-xs font-bold">USD</div>
                        </div>
                        <div className="flex justify-center"><ArrowLeftRight className="w-4 h-4 rotate-90 text-slate-300" /></div>
                        <div className="flex justify-between items-center text-[10px] font-bold text-slate-400 uppercase">
                          <span>Receive Asset</span>
                          <span>1 ETH ≈ ${prices['ethereum']?.usd.toLocaleString()}</span>
                        </div>
                        <div className="w-full bg-slate-50 border border-slate-100 p-4 rounded-xl text-2xl font-bold flex justify-between items-center">
                          <span>0.00</span>
                          <div className="flex items-center gap-2 p-1 bg-white border border-slate-100 rounded-lg text-xs font-bold px-3">
                            <img src={ASSETS[0].icon} className="w-4 h-4 rounded-full" />
                            ETH
                          </div>
                        </div>
                     </div>
                     <Button className="w-full h-12 bg-blue-900 font-bold rounded-xl">PREVIEW BUY</Button>
                   </motion.div>
                 )}
                 {activeTab === 'send' && (
                   <motion.div key="send" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
                      <div className="space-y-4">
                        <div className="space-y-2">
                          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-1">Recipient Address</label>
                          <input className="w-full bg-slate-50 border border-slate-100 p-4 rounded-xl text-xs font-mono outline-none" placeholder="0x..." />
                        </div>
                        <div className="space-y-2">
                          <div className="flex justify-between items-center px-1">
                            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Amount</label>
                            <span className="text-[10px] text-slate-400">Balance: 2.45 ETH</span>
                          </div>
                          <div className="relative">
                            <input className="w-full bg-slate-50 border border-slate-100 p-4 rounded-xl text-2xl font-bold outline-none font-mono" placeholder="0.00" type="number" />
                            <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-2 p-1.5 bg-white border border-slate-100 rounded-lg text-xs font-bold px-3">
                              <img src={ASSETS[0].icon} className="w-4 h-4 rounded-full" />
                              ETH
                            </div>
                          </div>
                        </div>
                      </div>
                      <Button className="w-full h-12 bg-slate-900 font-bold rounded-xl flex items-center justify-center gap-2">
                        <Send className="w-4 h-4" /> SEND ASSETS
                      </Button>
                   </motion.div>
                 )}
               </AnimatePresence>
             </div>
          </Card>
          <Card className="border-none shadow-sm bg-slate-900 text-white p-6 rounded-2xl">
             <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center"><ShieldCheck className="w-5 h-5" /></div>
                <div><div className="font-bold text-sm">SafeGuard Protected</div><div className="text-[10px] text-blue-300 font-bold tracking-widest uppercase">Multi-Sig Verified</div></div>
             </div>
             <div className="space-y-4">
                <div className="flex justify-between items-center text-xs"><span className="text-slate-400">Active Yield Farming</span><span className="font-bold text-emerald-400">8.2% APY</span></div>
                <div className="flex justify-between items-center text-xs"><span className="text-slate-400">Cold Storage Asset Ratio</span><span className="font-bold">98.4%</span></div>
                <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden"><div className="h-full bg-blue-600 w-[98.4%]" /></div>
             </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
