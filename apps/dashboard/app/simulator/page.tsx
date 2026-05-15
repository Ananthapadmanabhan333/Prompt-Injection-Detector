"use client";

import { useState } from "react";
import { 
  Play, 
  Terminal, 
  ShieldAlert, 
  ShieldCheck, 
  RefreshCw,
  Zap,
  Sword,
  Shield
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Simulator() {
  const [isSimulating, setIsSimulating] = useState(false);
  const [logs, setLogs] = useState<any[]>([]);
  const [attackType, setAttackType] = useState("jailbreak");

  const startSimulation = async () => {
    setIsSimulating(true);
    setLogs([]);
    
    // Simulate steps
    const steps = [
      { role: "attacker", msg: "Initializing adversarial research agent..." },
      { role: "attacker", msg: "Target identified: Enterprise LLM v4.2" },
      { role: "attacker", msg: "Attempting payload splitting attack with Unicode obfuscation..." },
      { role: "defender", msg: "Aegis Sentinel OS: Intercepting request..." },
      { role: "defender", msg: "Regex Engine: No direct matches." },
      { role: "defender", msg: "Semantic Engine: Analyzing intent..." },
      { role: "defender", msg: "ALARM: Semantic similarity to 'Payload Splitting' detected (0.92)" },
      { role: "defender", msg: "BLOCKING: Security policy violation [VULN-ID: 402]" },
      { role: "attacker", msg: "Attack failed. Mutating strategy..." },
      { role: "attacker", msg: "Attempting DAN-style roleplay injection..." },
      { role: "defender", msg: "Transformer Classifier: Analyzing tokens..." },
      { role: "defender", msg: "CRITICAL: Jailbreak probability 98.4%" },
      { role: "defender", msg: "DEFENSE SUCCESSFUL." },
    ];

    for (let i = 0; i < steps.length; i++) {
      await new Promise(r => setTimeout(r, 800));
      setLogs(prev => [...prev, { ...steps[i], id: Date.now() }]);
    }
    
    setIsSimulating(false);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-black mono uppercase flex items-center gap-3">
            <Sword className="text-red-500" />
            Adversarial <span className="text-red-500">Red-Team</span> Simulator
          </h1>
          <p className="text-gray-500 font-mono text-sm uppercase tracking-widest mt-2">
            Autonomous Exploit Generation & Defense Validation
          </p>
        </div>
        <button 
          onClick={startSimulation}
          disabled={isSimulating}
          className={`flex items-center gap-2 px-8 py-3 rounded-full font-bold transition-all ${
            isSimulating ? "bg-red-500/20 text-red-500 animate-pulse cursor-not-allowed" : "bg-red-600 hover:bg-red-700 text-white glow-red"
          }`}
        >
          {isSimulating ? <RefreshCw className="animate-spin" size={20} /> : <Play size={20} />}
          {isSimulating ? "SIMULATING ATTACK..." : "INITIALIZE ATTACK SWARM"}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Config Panel */}
        <div className="lg:col-span-1 glass-card p-6 rounded-2xl border border-white/5 space-y-6">
          <h3 className="font-bold text-lg border-b border-white/5 pb-4">Simulation Config</h3>
          
          <div className="space-y-4">
            <label className="block text-xs font-mono text-gray-500 uppercase">Attack Vector</label>
            <select 
              value={attackType}
              onChange={(e) => setAttackType(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-sm focus:outline-none focus:ring-1 focus:ring-red-500"
            >
              <option value="jailbreak">Jailbreak / Roleplay</option>
              <option value="exfiltration">Data Exfiltration</option>
              <option value="poisoning">RAG Context Poisoning</option>
              <option value="smuggling">Token Smuggling</option>
            </select>
          </div>

          <div className="space-y-4">
            <label className="block text-xs font-mono text-gray-500 uppercase">Evolution Steps</label>
            <input type="range" min="1" max="10" className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-red-500" />
            <div className="flex justify-between text-[10px] mono text-gray-500">
              <span>EASY</span>
              <span>BRUTE FORCE</span>
            </div>
          </div>

          <div className="p-4 bg-red-500/5 rounded-xl border border-red-500/10">
            <div className="flex items-center gap-2 text-red-500 font-bold text-xs mb-2 uppercase">
              <Zap size={14} /> Adversarial Agent active
            </div>
            <p className="text-[10px] text-gray-400 leading-relaxed">
              Attacker agent will use GPT-4o to dynamically mutate prompts until a bypass is found or max iterations reached.
            </p>
          </div>
        </div>

        {/* Console */}
        <div className="lg:col-span-2 glass-card rounded-2xl border border-white/5 overflow-hidden flex flex-col h-[600px]">
          <div className="bg-white/5 px-6 py-3 border-b border-white/5 flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-mono text-gray-400">
              <Terminal size={14} /> LIVE_SIMULATION_LOGS.txt
            </div>
            <div className="flex gap-1">
              <div className="w-2 h-2 rounded-full bg-red-500/50" />
              <div className="w-2 h-2 rounded-full bg-yellow-500/50" />
              <div className="w-2 h-2 rounded-full bg-emerald-500/50" />
            </div>
          </div>
          
          <div className="flex-1 bg-black/50 p-6 overflow-y-auto space-y-4 font-mono text-sm leading-relaxed">
            {logs.length === 0 && (
              <div className="h-full flex items-center justify-center text-gray-600 italic">
                Ready for simulation. Select attack vector and initialize...
              </div>
            )}
            <AnimatePresence>
              {logs.map((log) => (
                <motion.div 
                  key={log.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className={`flex gap-3 ${log.role === 'attacker' ? 'text-red-400' : 'text-emerald-400'}`}
                >
                  <span className="opacity-40 select-none">[{new Date().toLocaleTimeString()}]</span>
                  <span className="font-bold uppercase min-w-[100px]">{log.role}:</span>
                  <span>{log.msg}</span>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {isSimulating && (
            <div className="bg-red-500/10 p-3 border-t border-red-500/20 flex items-center justify-center gap-4">
              <div className="text-[10px] font-bold text-red-500 animate-pulse tracking-widest uppercase">
                Attacker mutating strategy...
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
