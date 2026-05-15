import type { Metadata } from "next";
import { Inter, Roboto_Mono } from "next/font/google";
import "../styles/globals.css";
import { Shield, Activity, Terminal, LayoutDashboard, Settings, AlertTriangle } from "lucide-react";
import Link from "next/link";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const mono = Roboto_Mono({ subsets: ["latin"], variable: "--font-mono" });

export const metadata: Metadata = {
  title: "Aegis Sentinel OS | AI Security Operations Center",
  description: "Enterprise-grade detection and mitigation of prompt injections and AI threats.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${mono.variable} font-sans bg-black text-white`}>
        <div className="flex h-screen overflow-hidden cyber-grid">
          {/* Sidebar */}
          <aside className="w-64 glass-card border-r border-white/10 flex flex-col z-20">
            <div className="p-6 flex items-center gap-3">
              <Shield className="text-emerald-500 w-8 h-8" />
              <span className="font-bold text-xl tracking-tight text-emerald-500">AEGIS <span className="text-white">OS</span></span>
            </div>
            
            <nav className="flex-1 px-4 py-6 space-y-2">
              <SidebarLink href="/" icon={<LayoutDashboard size={20} />} label="Threat Summary" active />
              <SidebarLink href="/threat-center" icon={<AlertTriangle size={20} />} label="Attack Logs" />
              <SidebarLink href="/simulator" icon={<Terminal size={20} />} label="Red-Team Sim" />
              <SidebarLink href="/analytics" icon={<Activity size={20} />} label="Security Analytics" />
            </nav>

            <div className="p-4 border-t border-white/10">
              <div className="flex items-center gap-3 p-3 glass-card rounded-lg opacity-80">
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-xs font-mono text-emerald-500 uppercase tracking-widest">System Operational</span>
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <main className="flex-1 overflow-y-auto relative p-8">
            <div className="scanline" />
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}

function SidebarLink({ href, icon, label, active = false }: { href: string, icon: React.ReactNode, label: string, active?: boolean }) {
  return (
    <Link 
      href={href}
      className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
        active 
          ? "bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 glow-green" 
          : "hover:bg-white/5 text-gray-400 hover:text-white"
      }`}
    >
      {icon}
      <span className="text-sm font-medium">{label}</span>
    </Link>
  );
}
