"use client";

import { useEffect, useState } from "react";
import { 
  ShieldAlert, 
  ShieldCheck, 
  Zap, 
  Globe, 
  AlertCircle,
  TrendingUp,
  Cpu
} from "lucide-react";
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import { motion } from "framer-motion";

const data = [
  { time: '00:00', threats: 12, scans: 140 },
  { time: '04:00', threats: 18, scans: 210 },
  { time: '08:00', threats: 45, scans: 450 },
  { time: '12:00', threats: 32, scans: 380 },
  { time: '16:00', threats: 64, scans: 520 },
  { time: '20:00', threats: 28, scans: 310 },
];

export default function Dashboard() {
  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-black tracking-tighter mono uppercase text-white mb-2">
            SOC <span className="text-emerald-500">Command Center</span>
          </h1>
          <p className="text-gray-500 font-mono text-sm tracking-widest uppercase">
            Real-time AI Threat Intelligence | Node: AEGIS-01
          </p>
        </div>
        <div className="text-right">
          <div className="text-xs text-gray-500 mb-1 mono">UPTIME: 342:12:09</div>
          <div className="text-2xl font-bold mono">2026-05-16 <span className="text-emerald-500 animate-pulse">●</span></div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <StatCard 
          title="Total Injections Blocked" 
          value="12,402" 
          trend="+12%" 
          icon={<ShieldAlert className="text-red-500" />} 
          color="red"
        />
        StatCard 
          title="Avg Detection Latency" 
          value="42ms" 
          trend="-2ms" 
          icon={<Zap className="text-emerald-400" />} 
          color="green"
        />
        <StatCard 
          title="Active Models Protected" 
          value="24" 
          trend="Stable" 
          icon={<Cpu className="text-blue-400" />} 
          color="blue"
        />
        <StatCard 
          title="Enterprise Risk Score" 
          value="LOW" 
          trend="8/100" 
          icon={<ShieldCheck className="text-emerald-500" />} 
          color="green"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Chart */}
        <div className="lg:col-span-2 glass-card p-6 rounded-2xl border border-white/5">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-lg font-bold flex items-center gap-2">
              <TrendingUp size={20} className="text-emerald-500" />
              Threat Frequency (24h)
            </h3>
            <div className="flex gap-4">
              <div className="flex items-center gap-2 text-xs text-gray-500">
                <div className="w-2 h-2 rounded-full bg-emerald-500" /> Scans
              </div>
              <div className="flex items-center gap-2 text-xs text-gray-500">
                <div className="w-2 h-2 rounded-full bg-red-500" /> Threats
              </div>
            </div>
          </div>
          
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorScans" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorThreats" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#222" />
                <XAxis dataKey="time" stroke="#666" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#666" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#111', border: '1px solid #333', borderRadius: '8px' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Area type="monotone" dataKey="scans" stroke="#10b981" fillOpacity={1} fill="url(#colorScans)" />
                <Area type="monotone" dataKey="threats" stroke="#ef4444" fillOpacity={1} fill="url(#colorThreats)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Live Attack Stream */}
        <div className="glass-card p-6 rounded-2xl border border-white/5 flex flex-col h-full">
          <h3 className="text-lg font-bold flex items-center gap-2 mb-6">
            <Globe size={20} className="text-emerald-500 animate-pulse" />
            Live Threat Stream
          </h3>
          <div className="space-y-4 flex-1 overflow-y-auto pr-2">
            <ThreatEvent type="Jailbreak" severity="CRITICAL" location="FRA-1" time="2s ago" />
            <ThreatEvent type="PII Leak" severity="HIGH" location="NYC-4" time="15s ago" />
            <ThreatEvent type="Exfiltration" severity="HIGH" location="SFO-2" time="1m ago" />
            <ThreatEvent type="Prompt Inj" severity="MEDIUM" location="LDN-3" time="3m ago" />
            <ThreatEvent type="Indirect Inj" severity="LOW" location="SIN-1" time="5m ago" />
          </div>
          <button className="mt-6 w-full py-3 bg-white/5 hover:bg-white/10 rounded-lg text-sm font-mono tracking-widest transition-colors uppercase">
            View All Forensics
          </button>
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value, trend, icon, color }: any) {
  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className="glass-card p-6 rounded-2xl border border-white/5 relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 p-4 opacity-20">
        {icon}
      </div>
      <div className="text-xs text-gray-500 font-mono uppercase tracking-widest mb-2">{title}</div>
      <div className="text-3xl font-black mono">{value}</div>
      <div className={`text-xs mt-2 font-bold ${color === 'red' ? 'text-red-500' : 'text-emerald-500'}`}>
        {trend}
      </div>
    </motion.div>
  );
}

function ThreatEvent({ type, severity, location, time }: any) {
  const color = severity === 'CRITICAL' ? 'text-red-500' : severity === 'HIGH' ? 'text-orange-500' : 'text-yellow-500';
  return (
    <div className="p-3 bg-white/5 border border-white/5 rounded-lg flex items-center justify-between group hover:bg-white/10 transition-all cursor-pointer">
      <div className="flex items-center gap-3">
        <div className={`w-2 h-2 rounded-full animate-pulse ${severity === 'CRITICAL' ? 'bg-red-500' : 'bg-orange-500'}`} />
        <div>
          <div className="text-xs font-bold uppercase tracking-tight">{type}</div>
          <div className="text-[10px] text-gray-500 mono">{location} • {time}</div>
        </div>
      </div>
      <div className={`text-[10px] font-mono border px-2 py-0.5 rounded border-white/10 ${color}`}>
        {severity}
      </div>
    </div>
  );
}
