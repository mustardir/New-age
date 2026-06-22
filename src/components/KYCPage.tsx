import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ShieldCheck, UserCheck, Shield, ChevronRight, Lock } from 'lucide-react';
import { useAuth } from '../lib/AuthContext';
import { motion } from 'motion/react';

export default function KYCPage() {
  const { updateUser, user } = useAuth();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    ssn: '',
    dateOfBirth: '',
    address: '',
    city: '',
    state: '',
    zip: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/kyc/submit', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (data.success) {
        updateUser(data.user);
      } else {
        alert(data.error);
      }
    } catch (e) {
      alert('KYC submission failed');
    }
  };

  return (
    <div className="min-h-screen bg-[#fcfdfe] flex items-center justify-center p-4">
      <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-100">
        
        {/* Left Info Panel */}
        <div className="bg-blue-900 p-8 md:p-12 text-white relative flex flex-col justify-between overflow-hidden">
           <div className="relative z-10 transition-all">
             <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center mb-8 border border-white/10">
                <ShieldCheck className="w-6 h-6 text-blue-300" />
             </div>
             <h1 className="text-3xl font-bold tracking-tight mb-4 leading-tight">Institutional Account Verification</h1>
             <p className="text-blue-200 text-sm leading-relaxed mb-8 opacity-80 decoration-slate-400">
               To provide the highest level of security and comply with global financial regulations, we require a few more identity details. Your data is encrypted and handled with bank-grade security protocol.
             </p>
             
             <div className="space-y-6">
                {[
                  { icon: <UserCheck className="w-4 h-4" />, title: 'Identity Verification', desc: 'Secure document-less verification' },
                  { icon: <Shield className="w-4 h-4" />, title: 'Asset Protection', desc: 'SIPC and FDIC equivalent safeguards' },
                  { icon: <Lock className="w-4 h-4" />, title: 'Encrypted Vault', desc: 'Zero-knowledge SSN storage' },
                ].map((item, i) => (
                  <div key={item.title} className="flex gap-4">
                    <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center shrink-0 border border-white/10">
                       {item.icon}
                    </div>
                    <div>
                       <div className="text-xs font-bold text-white mb-0.5">{item.title}</div>
                       <div className="text-[10px] text-blue-300 font-medium tracking-wide uppercase">{item.desc}</div>
                    </div>
                  </div>
                ))}
             </div>
           </div>

           {/* Decorative pattern */}
           <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-blue-400/10 rounded-full blur-3xl" />
        </div>

        {/* Right Form Panel */}
        <div className="p-8 md:p-12 bg-white overflow-y-auto max-h-[90vh] custom-scrollbar">
          <form onSubmit={handleSubmit} className="space-y-8">
             <div>
               <div className="text-xs font-bold text-blue-900 uppercase tracking-widest mb-2 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-blue-50 flex items-center justify-center text-[10px]">01</span>
                  Personal Information
               </div>
               <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                  <div className="space-y-1.5 px-1 py-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase ml-1">Social Security Number</label>
                    <Input 
                      type="password" 
                      placeholder="***-**-****" 
                      className="bg-slate-50 border-slate-100 transition-all font-mono"
                      value={formData.ssn}
                      onChange={(e) => setFormData({...formData, ssn: e.target.value})}
                      required 
                    />
                  </div>
                  <div className="space-y-1.5 px-1 py-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase ml-1">Date of Birth</label>
                    <Input 
                      type="date" 
                      className="bg-slate-50 border-slate-100 transition-all"
                      value={formData.dateOfBirth}
                      onChange={(e) => setFormData({...formData, dateOfBirth: e.target.value})}
                      required 
                    />
                  </div>
               </div>
             </div>

             <div>
               <div className="text-xs font-bold text-blue-900 uppercase tracking-widest mb-2 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-blue-50 flex items-center justify-center text-[10px]">02</span>
                  Permanent Address
               </div>
               <div className="grid grid-cols-1 md:grid-cols-1 gap-4 mt-4">
                  <div className="space-y-1.5 px-1 py-1">
                     <label className="text-[10px] font-bold text-slate-400 uppercase ml-1">Street Address</label>
                     <Input 
                        placeholder="123 Financial Way" 
                        className="bg-slate-50 border-slate-100 transition-all"
                        value={formData.address}
                        onChange={(e) => setFormData({...formData, address: e.target.value})}
                        required 
                      />
                  </div>
               </div>
               <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                  <div className="space-y-1.5 px-1 py-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase ml-1">City</label>
                    <Input 
                      placeholder="New York" 
                      className="bg-slate-50 border-slate-100" 
                      value={formData.city}
                      onChange={(e) => setFormData({...formData, city: e.target.value})}
                      required 
                    />
                  </div>
                  <div className="space-y-1.5 px-1 py-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase ml-1">State</label>
                    <Input 
                      placeholder="NY" 
                      className="bg-slate-50 border-slate-100" 
                      value={formData.state}
                      onChange={(e) => setFormData({...formData, state: e.target.value})}
                      required 
                    />
                  </div>
                  <div className="space-y-1.5 px-1 py-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase ml-1">Zip Code</label>
                    <Input 
                      placeholder="10001" 
                      className="bg-slate-50 border-slate-100 font-mono" 
                      value={formData.zip}
                      onChange={(e) => setFormData({...formData, zip: e.target.value})}
                      required 
                    />
                  </div>
               </div>
             </div>

             <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                <p className="text-[10px] text-slate-500 leading-relaxed italic">
                  By clicking "Complete Verification", you agree to our Terms of Use and authorize QFX Finance to perform a soft-credit identity check. This will NOT impact your credit score.
                </p>
             </div>

             <Button type="submit" className="w-full bg-blue-900 hover:bg-blue-800 text-white font-bold h-14 group">
                COMPLETE VERIFICATION <ChevronRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
             </Button>

             <div className="text-center">
                <Button variant="ghost" className="text-slate-400 text-[10px] font-bold uppercase tracking-widest hover:text-slate-600">Save Progress & Exit</Button>
             </div>
          </form>
        </div>
      </div>
    </div>
  );
}
