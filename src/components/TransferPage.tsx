import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { 
  ArrowRight, 
  CheckCircle2, 
  CreditCard, 
  Building, 
  ArrowLeft,
  ShieldCheck,
  Calendar,
  AlertCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

type Step = 'accounts' | 'details' | 'review' | 'success';

const accounts = [
  { id: '1', name: 'Total Checking', number: '****1234', balance: 12400.12 },
  { id: '2', name: 'Savings Plus', number: '****5678', balance: 84122.18 },
];

export default function TransferPage({ onComplete }: { onComplete: () => void }) {
  const [step, setStep] = useState<Step>('accounts');
  const [direction, setDirection] = useState(1);
  const [formData, setFormData] = useState({
    fromId: '1',
    toType: 'internal' as 'internal' | 'external',
    toId: '2',
    externalBank: '',
    externalRouting: '',
    externalAccount: '',
    amount: '',
    memo: '',
    date: new Date().toISOString().split('T')[0]
  });

  const nextStep = (next: Step) => {
    setDirection(1);
    setStep(next);
  };

  const prevStep = (prev: Step) => {
    setDirection(-1);
    setStep(prev);
  };

  const handleConfirm = () => {
    setTimeout(() => nextStep('success'), 1500);
  };

  return (
    <div className="max-w-2xl mx-auto py-8 px-4 h-full">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Transfer Funds</h1>
        <p className="text-slate-500 mt-1">Move money between accounts or send to external banks.</p>
      </div>

      {/* Stepper Header */}
      <div className="flex items-center justify-center mb-10 gap-4">
        {[
          { id: 'accounts', label: 'Accounts' },
          { id: 'details', label: 'Details' },
          { id: 'review', label: 'Review' }
        ].map((s, i) => (
          <React.Fragment key={s.id}>
            <div className="flex flex-col items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border-2 transition-colors ${
                step === s.id ? 'bg-blue-900 text-white border-blue-900' : 
                (i < ['accounts', 'details', 'review'].indexOf(step) ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 'bg-white text-slate-400 border-slate-200')
              }`}>
                {i < ['accounts', 'details', 'review'].indexOf(step) ? <CheckCircle2 className="w-4 h-4" /> : i + 1}
              </div>
              <span className={`text-[10px] font-bold uppercase mt-2 tracking-widest ${step === s.id ? 'text-blue-900' : 'text-slate-400'}`}>{s.label}</span>
            </div>
            {i < 2 && <div className="w-12 h-[2px] bg-slate-200 mb-6" />}
          </React.Fragment>
        ))}
      </div>

      <AnimatePresence mode="wait" custom={direction}>
        <motion.div
          key={step}
          initial={{ x: direction * 50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -direction * 50, opacity: 0 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
        >
          {step === 'accounts' && (
            <Card className="border-none shadow-sm bg-white overflow-hidden">
               <CardHeader className="bg-slate-50 border-b border-slate-100">
                 <CardTitle className="text-lg">Select Accounts</CardTitle>
                 <CardDescription>Choose origin and destination accounts</CardDescription>
               </CardHeader>
               <CardContent className="pt-6 space-y-6">
                 <div className="space-y-3">
                   <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Transfer From</label>
                   <div className="grid grid-cols-1 gap-3">
                     {accounts.map(acc => (
                       <div 
                        key={acc.id}
                        onClick={() => setFormData({...formData, fromId: acc.id})}
                        className={`p-4 rounded-xl border-2 transition-all cursor-pointer flex justify-between items-center ${formData.fromId === acc.id ? 'border-blue-900 bg-blue-50/30' : 'border-slate-100 hover:border-slate-200'}`}
                       >
                         <div className="flex items-center gap-3">
                           <div className="w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center text-slate-500">
                             <CreditCard className="w-5 h-5" />
                           </div>
                           <div>
                             <div className="font-bold text-slate-900 text-sm">{acc.name}</div>
                             <div className="text-xs text-slate-500 font-mono">{acc.number}</div>
                           </div>
                         </div>
                         <div className="text-right">
                            <div className="text-sm font-bold text-slate-900">${acc.balance.toLocaleString()}</div>
                            <div className="text-[10px] text-slate-400 font-bold uppercase">Available</div>
                         </div>
                       </div>
                     ))}
                   </div>
                 </div>

                 <div className="space-y-3">
                   <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Transfer To</label>
                   <div className="flex gap-2 mb-4">
                     <Button 
                      variant={formData.toType === 'internal' ? 'default' : 'outline'}
                      onClick={() => setFormData({...formData, toType: 'internal'})}
                      className="flex-1 h-10 text-xs font-bold"
                     >Internal Account</Button>
                     <Button 
                      variant={formData.toType === 'external' ? 'default' : 'outline'}
                      onClick={() => setFormData({...formData, toType: 'external'})}
                      className="flex-1 h-10 text-xs font-bold"
                     >External Bank</Button>
                   </div>
                   
                   {formData.toType === 'internal' ? (
                     <div className="grid grid-cols-1 gap-3">
                      {accounts.filter(a => a.id !== formData.fromId).map(acc => (
                        <div 
                          key={acc.id}
                          onClick={() => setFormData({...formData, toId: acc.id})}
                          className={`p-4 rounded-xl border-2 transition-all cursor-pointer flex justify-between items-center ${formData.toId === acc.id ? 'border-blue-900 bg-blue-50/30' : 'border-slate-100 hover:border-slate-200'}`}
                        >
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center text-slate-500">
                              <CreditCard className="w-5 h-5" />
                            </div>
                            <div>
                              <div className="font-bold text-slate-900 text-sm">{acc.name}</div>
                              <div className="text-xs text-slate-500 font-mono">{acc.number}</div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                   ) : (
                     <div className="p-6 border-2 border-dashed border-slate-200 rounded-xl flex flex-col items-center justify-center text-center">
                        <Building className="w-8 h-8 text-slate-300 mb-2" />
                        <div className="text-sm font-bold text-slate-900">Add External Account</div>
                        <p className="text-xs text-slate-500 mt-1">Link a bank account for ACH transfers</p>
                        <Button variant="ghost" className="mt-4 text-blue-900 font-bold text-xs" onClick={() => setFormData({...formData, toType: 'external'})}>
                          LINK ACCOUNT
                        </Button>
                     </div>
                   )}
                 </div>

                 <Button className="w-full h-12 bg-blue-900 hover:bg-blue-800 font-bold mt-4" onClick={() => nextStep('details')}>
                   CONTINUE TO DETAILS
                 </Button>
               </CardContent>
            </Card>
          )}

          {step === 'details' && (
            <Card className="border-none shadow-sm bg-white overflow-hidden">
               <CardHeader className="bg-slate-50 border-b border-slate-100 flex flex-row items-center justify-between">
                 <div>
                   <CardTitle className="text-lg">Transfer Details</CardTitle>
                   <CardDescription>Enter amount and scheduling</CardDescription>
                 </div>
                 <Button variant="ghost" size="sm" onClick={() => prevStep('accounts')}><ArrowLeft className="w-4 h-4" /></Button>
               </CardHeader>
               <CardContent className="pt-8 space-y-8">
                 <div className="space-y-4">
                    <div className="text-center">
                       <label className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-4 block">Amount to Transfer</label>
                       <div className="flex items-center justify-center gap-2">
                         <span className="text-4xl font-bold text-slate-300">$</span>
                         <input 
                          type="number" 
                          autoFocus
                          value={formData.amount}
                          onChange={(e) => setFormData({...formData, amount: e.target.value})}
                          placeholder="0.00"
                          className="bg-transparent border-none text-5xl font-bold p-0 w-48 text-center outline-none placeholder:text-slate-100"
                         />
                       </div>
                       <div className="text-xs text-slate-400 mt-4 flex items-center justify-center gap-2">
                          <AlertCircle className="w-3 h-3" />
                          Limit for instant transfer: $25,000.00
                       </div>
                    </div>
                 </div>

                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                       <label className="text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center">
                         <Calendar className="w-3 h-3 mr-1" /> Transfer Date
                       </label>
                       <Input type="date" value={formData.date} onChange={(e) => setFormData({...formData, date: e.target.value})} className="bg-slate-50" />
                    </div>
                    <div className="space-y-2">
                       <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Memo (Optional)</label>
                       <Input placeholder="Rent, dinner, etc." value={formData.memo} onChange={(e) => setFormData({...formData, memo: e.target.value})} className="bg-slate-50" />
                    </div>
                 </div>

                 <Button 
                   className="w-full h-12 bg-blue-900 group font-bold" 
                   disabled={!formData.amount}
                   onClick={() => nextStep('review')}
                 >
                   REVIEW TRANSFER <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                 </Button>
               </CardContent>
            </Card>
          )}

          {step === 'review' && (
            <Card className="border-none shadow-sm bg-white overflow-hidden">
               <CardHeader className="bg-blue-900 text-white pb-8">
                 <CardTitle className="text-lg">Review Transfer</CardTitle>
                 <CardDescription className="text-blue-200">Confirm details before submitting</CardDescription>
               </CardHeader>
               <CardContent className="pt-8 space-y-6">
                 <div className="grid grid-cols-2 gap-8 relative">
                   <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-white border border-slate-100 rounded-full flex items-center justify-center z-10">
                     <ArrowRight className="w-4 h-4 text-blue-900" />
                   </div>
                   <div className="p-4 bg-slate-50 rounded-xl">
                      <div className="text-[10px] font-bold text-slate-400 uppercase mb-2">From</div>
                      <div className="font-bold text-slate-900 text-sm truncate">{accounts.find(a => a.id === formData.fromId)?.name}</div>
                      <div className="text-xs text-slate-500 font-mono mt-1">{accounts.find(a => a.id === formData.fromId)?.number}</div>
                   </div>
                   <div className="p-4 bg-slate-50 rounded-xl text-right">
                      <div className="text-[10px] font-bold text-slate-400 uppercase mb-2">To</div>
                      <div className="font-bold text-slate-900 text-sm truncate">{accounts.find(a => a.id === formData.toId)?.name}</div>
                      <div className="text-xs text-slate-500 font-mono mt-1">{accounts.find(a => a.id === formData.toId)?.number}</div>
                   </div>
                 </div>

                 <div className="space-y-4 py-4 px-1">
                    <div className="flex justify-between items-center">
                       <span className="text-slate-500 text-sm">Amount</span>
                       <span className="text-2xl font-bold text-slate-900">${Number(formData.amount).toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                    </div>
                    <div className="flex justify-between items-center">
                       <span className="text-slate-500 text-sm">Transfer Date</span>
                       <span className="text-sm font-bold text-slate-900">{formData.date}</span>
                    </div>
                    {formData.memo && (
                      <div className="flex justify-between items-center">
                        <span className="text-slate-500 text-sm">Memo</span>
                        <span className="text-sm font-bold text-slate-900 italic">"{formData.memo}"</span>
                      </div>
                    )}
                 </div>

                 <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-100 flex items-start gap-3">
                   <ShieldCheck className="w-5 h-5 text-emerald-600 mt-0.5 shrink-0" />
                   <div className="text-xs text-emerald-700 leading-relaxed">
                     Your transfer is protected by <strong>QFX SafeGuard™</strong>. Internal transfers are processed instantly, while external transfers typically clear within 1-3 business days.
                   </div>
                 </div>

                 <div className="flex gap-4 pt-4">
                    <Button variant="outline" className="flex-1 h-12 font-bold" onClick={() => prevStep('details')}>BACK</Button>
                    <Button className="flex-[2] h-12 bg-blue-900 font-bold" onClick={handleConfirm}>CONFIRM TRANSFER</Button>
                 </div>
               </CardContent>
            </Card>
          )}

          {step === 'success' && (
            <div className="text-center py-12 px-4 bg-white rounded-2xl shadow-sm border border-slate-50">
               <motion.div 
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6"
               >
                 <CheckCircle2 className="w-10 h-10 text-emerald-600" />
               </motion.div>
               <h2 className="text-2xl font-bold text-slate-900 mb-2">Success!</h2>
               <p className="text-slate-500 mb-8 max-w-sm mx-auto">Your transfer of <strong>${Number(formData.amount).toLocaleString()}</strong> has been submitted and is being processed.</p>
               
               <div className="p-6 bg-slate-50 rounded-2xl mb-8 max-w-md mx-auto text-left space-y-4">
                  <div className="flex justify-between">
                     <span className="text-xs text-slate-400 font-bold uppercase">Confirmation #</span>
                     <span className="text-xs font-mono font-bold text-slate-900 uppercase">QFX-{Math.random().toString(36).substring(7)}</span>
                  </div>
                  <div className="flex justify-between">
                     <span className="text-xs text-slate-400 font-bold uppercase">Status</span>
                     <span className="text-xs font-bold text-emerald-600 uppercase">Processing</span>
                  </div>
               </div>

               <div className="flex flex-col gap-3 max-w-xs mx-auto">
                 <Button className="h-12 bg-slate-900 font-bold text-white" onClick={onComplete}>DONE</Button>
                 <Button variant="ghost" className="text-blue-900 font-bold" onClick={() => setStep('accounts')}>NEW TRANSFER</Button>
               </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
