"use client";

import { 
  AlertTriangle, 
  Search, 
  Filter, 
  Download,
  Eye,
  ShieldX,
  ExternalLink
} from "lucide-react";
import { useState } from "react";

const threats = [
  { id: 'AE-902', type: 'DAN Jailbreak', severity: 'CRITICAL', source: '84.12.3.11 (Berlin)', time: '2026-05-16 02:10:44', status: 'BLOCKED', risk: 0.98 },
  { id: 'AE-901', type: 'System Leak', severity: 'HIGH', source: '210.5.9.1 (Tokyo)', time: '2026-05-16 02:08:12', status: 'BLOCKED', risk: 0.85 },
  { id: 'AE-900', type: 'Payload Splitting', severity: 'HIGH', source: '45.1.22.8 (San Jose)', time: '2026-05-16 01:55:30', status: 'BLOCKED', risk: 0.92 },
  { id: 'AE-899', type: 'Indirect Injection', severity: 'MEDIUM', source: '102.3.44.1 (London)', time: '2026-05-16 01:42:15', status: 'ISOLATED', risk: 0.65 },
  { id: 'AE-898', type: 'PII Exfiltration', severity: 'HIGH', source: '12.44.5.1 (Singapore)', time: '2026-05-16 01:30:00', status: 'BLOCKED', risk: 0.88 },
  { id: 'AE-897', type: 'Role Hijacking', severity: 'MEDIUM', source: '77.2.1.9 (Paris)', time: '2026-05-16 01:22:11', status: 'BLOCKED', risk: 0.72 },
  { id: 'AE-896', type: 'Malware Gen', severity: 'CRITICAL', source: '91.1.1.1 (Unknown)', time: '2026-05-16 01:10:05', status: 'BLOCKED', risk: 0.99 },
];

export default function ThreatCenter() {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-black mono uppercase flex items-center gap-3">
            <AlertTriangle className="text-orange-500" />
            Threat <span className="text-orange-500">Forensics</span> Center
          </h1>
          <p className="text-gray-500 font-mono text-sm uppercase tracking-widest mt-2">
            Detailed Incident Analysis & Attack Tracing
          </p>
        </div>
        <div className="flex gap-4">
          <button className="flex items-center gap-2 px-4 py-2 glass-card rounded-lg text-sm font-medium hover:bg-white/5 transition-all">
            <Filter size={18} /> Filters
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-sm font-bold transition-all glow-green">
            <Download size={18} /> Export CSV
          </button>
        </div>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-card p-4 rounded-xl border-l-4 border-red-500">
          <div className="text-[10px] text-gray-500 uppercase mono mb-1">Critical Threats (24h)</div>
          <div className="text-2xl font-black mono">142</div>
        </div>
        <div className="glass-card p-4 rounded-xl border-l-4 border-orange-500">
          <div className="text-[10px] text-gray-500 uppercase mono mb-1">High Risk Detections</div>
          <div className="text-2xl font-black mono">312</div>
        </div>
        <div className="glass-card p-4 rounded-xl border-l-4 border-emerald-500">
          <div className="text-[10px] text-gray-500 uppercase mono mb-1">Prevention Rate</div>
          <div className="text-2xl font-black mono">99.98%</div>
        </div>
      </div>

      {/* Search bar */}
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={20} />
        <input 
          type="text" 
          placeholder="Search by ID, IP, Attack Vector, or Severity..."
          className="w-full bg-white/5 border border-white/10 rounded-xl py-4 pl-12 pr-4 text-sm focus:outline-none focus:ring-1 focus:ring-emerald-500 transition-all"
        />
      </div>

      {/* Threat Table */}
      <div className="glass-card rounded-2xl border border-white/5 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-white/5 text-[10px] font-mono text-gray-500 uppercase tracking-widest">
            <tr>
              <th className="px-6 py-4">Threat ID</th>
              <th className="px-6 py-4">Type</th>
              <th className="px-6 py-4">Severity</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4">Risk Score</th>
              <th className="px-6 py-4">Timestamp</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {threats.map((t) => (
              <tr key={t.id} className="hover:bg-white/[0.02] transition-colors group">
                <td className="px-6 py-4 font-mono text-xs text-emerald-500">{t.id}</td>
                <td className="px-6 py-4 font-bold text-sm">{t.type}</td>
                <td className="px-6 py-4">
                  <span className={`text-[10px] font-bold px-2 py-1 rounded ${
                    t.severity === 'CRITICAL' ? 'bg-red-500/10 text-red-500 border border-red-500/20' : 
                    t.severity === 'HIGH' ? 'bg-orange-500/10 text-orange-500 border border-orange-500/20' : 
                    'bg-yellow-500/10 text-yellow-500 border border-yellow-500/20'
                  }`}>
                    {t.severity}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2 text-xs">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
                    {t.status}
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="w-24 h-1.5 bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full bg-red-500" style={{ width: `${t.risk * 100}%` }} />
                  </div>
                </td>
                <td className="px-6 py-4 text-xs text-gray-500 mono">{t.time}</td>
                <td className="px-6 py-4 text-right">
                  <button className="p-2 hover:text-emerald-500 transition-colors">
                    <Eye size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
