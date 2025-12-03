import DashboardLayout from "@/components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowLeft, Save, Play, Plus, Settings, Trash2, Copy } from "lucide-react";
import { Link } from "wouter";
import { useState } from "react";

export default function Builder() {
  const [nodes, setNodes] = useState([
    { id: 1, type: 'trigger', title: 'New Email Received', icon: '📧', x: 100, y: 100 },
    { id: 2, type: 'action', title: 'Extract Data with AI', icon: '🤖', x: 100, y: 250 },
    { id: 3, type: 'condition', title: 'If Invoice > $1000', icon: '⚡', x: 100, y: 400 },
  ]);

  return (
    <div className="h-screen flex flex-col bg-background font-sans overflow-hidden">
      {/* Builder Header */}
      <header className="h-16 border-b border-border bg-background flex items-center justify-between px-6 z-50">
        <div className="flex items-center gap-4">
          <Link href="/dashboard/workflows">
            <Button variant="ghost" size="icon" className="rounded-none hover:bg-secondary">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <div>
            <h1 className="text-lg font-display font-bold flex items-center gap-2">
              Invoice Processing Flow
              <span className="text-xs font-normal text-muted-foreground bg-secondary px-2 py-0.5 rounded-none">Draft</span>
            </h1>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" className="rounded-none border-2 gap-2">
            <Save className="h-4 w-4" /> Save
          </Button>
          <Button className="bg-accent hover:bg-accent/90 rounded-none gap-2">
            <Play className="h-4 w-4" /> Test Run
          </Button>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar - Tools */}
        <aside className="w-64 bg-sidebar border-r border-border flex flex-col">
          <div className="p-4 border-b border-border">
            <h3 className="font-display font-bold text-sm uppercase tracking-wider text-muted-foreground mb-4">Components</h3>
            <div className="space-y-2">
              {['Trigger', 'Action', 'Condition', 'Loop', 'Delay'].map((item) => (
                <div key={item} className="p-3 bg-background border border-border hover:border-primary cursor-grab active:cursor-grabbing transition-colors flex items-center gap-3 shadow-sm">
                  <div className="w-6 h-6 bg-secondary rounded-none flex items-center justify-center text-xs font-bold">
                    {item[0]}
                  </div>
                  <span className="font-medium text-sm">{item}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="p-4">
            <h3 className="font-display font-bold text-sm uppercase tracking-wider text-muted-foreground mb-4">Integrations</h3>
            <div className="space-y-2">
              {['Gmail', 'Slack', 'Salesforce', 'Notion', 'Stripe'].map((item) => (
                <div key={item} className="p-3 bg-background border border-border hover:border-primary cursor-grab active:cursor-grabbing transition-colors flex items-center gap-3 shadow-sm">
                  <div className="w-6 h-6 bg-secondary rounded-none flex items-center justify-center text-xs font-bold">
                    {item[0]}
                  </div>
                  <span className="font-medium text-sm">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </aside>

        {/* Canvas Area */}
        <main className="flex-1 bg-secondary/20 relative overflow-auto p-8">
          <div className="absolute inset-0 grid-lines opacity-10 pointer-events-none" />
          
          {/* Nodes */}
          <div className="relative w-full h-full min-h-[800px]">
            {/* Connecting Lines (Static for demo) */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
              <line x1="250" y1="140" x2="250" y2="250" stroke="var(--border)" strokeWidth="2" />
              <line x1="250" y1="310" x2="250" y2="400" stroke="var(--border)" strokeWidth="2" />
              <path d="M 250 460 L 250 500 L 150 500 L 150 550" fill="none" stroke="var(--border)" strokeWidth="2" />
              <path d="M 250 460 L 250 500 L 350 500 L 350 550" fill="none" stroke="var(--border)" strokeWidth="2" />
            </svg>

            {/* Node 1 */}
            <div className="absolute left-[150px] top-[80px] w-[200px] bg-background border-2 border-primary shadow-lg z-10 group">
              <div className="p-3 border-b border-border bg-primary/5 flex items-center justify-between">
                <span className="font-bold text-xs uppercase tracking-wider text-primary">Trigger</span>
                <Settings className="h-3 w-3 text-muted-foreground cursor-pointer hover:text-foreground" />
              </div>
              <div className="p-4 flex items-center gap-3">
                <div className="w-8 h-8 bg-red-100 text-red-600 flex items-center justify-center rounded-none">M</div>
                <div>
                  <p className="font-bold text-sm">Gmail</p>
                  <p className="text-xs text-muted-foreground">New Email</p>
                </div>
              </div>
              <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-6 h-6 bg-background border-2 border-primary rounded-full flex items-center justify-center z-20 cursor-pointer hover:scale-110 transition-transform">
                <Plus className="h-3 w-3 text-primary" />
              </div>
            </div>

            {/* Node 2 */}
            <div className="absolute left-[150px] top-[250px] w-[200px] bg-background border border-border hover:border-primary shadow-md z-10 group transition-colors">
              <div className="p-3 border-b border-border bg-secondary/30 flex items-center justify-between">
                <span className="font-bold text-xs uppercase tracking-wider text-muted-foreground">Action</span>
                <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Copy className="h-3 w-3 text-muted-foreground cursor-pointer hover:text-foreground" />
                  <Trash2 className="h-3 w-3 text-muted-foreground cursor-pointer hover:text-destructive" />
                </div>
              </div>
              <div className="p-4 flex items-center gap-3">
                <div className="w-8 h-8 bg-blue-100 text-blue-600 flex items-center justify-center rounded-none">AI</div>
                <div>
                  <p className="font-bold text-sm">OpenAI</p>
                  <p className="text-xs text-muted-foreground">Extract Data</p>
                </div>
              </div>
              <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-6 h-6 bg-background border border-border rounded-full flex items-center justify-center z-20 cursor-pointer hover:border-primary hover:text-primary transition-colors">
                <Plus className="h-3 w-3 text-muted-foreground" />
              </div>
            </div>

            {/* Node 3 */}
            <div className="absolute left-[150px] top-[400px] w-[200px] bg-background border border-border hover:border-primary shadow-md z-10 group transition-colors">
              <div className="p-3 border-b border-border bg-secondary/30 flex items-center justify-between">
                <span className="font-bold text-xs uppercase tracking-wider text-muted-foreground">Condition</span>
              </div>
              <div className="p-4 flex items-center gap-3">
                <div className="w-8 h-8 bg-yellow-100 text-yellow-600 flex items-center justify-center rounded-none">⚡</div>
                <div>
                  <p className="font-bold text-sm">Logic</p>
                  <p className="text-xs text-muted-foreground">If Amount {'>'} 1000</p>
                </div>
              </div>
              {/* Branch outputs */}
              <div className="absolute -bottom-3 left-1/4 -translate-x-1/2 w-16 h-5 bg-green-100 border border-green-200 text-[10px] text-green-700 flex items-center justify-center font-bold rounded-none">
                TRUE
              </div>
              <div className="absolute -bottom-3 left-3/4 -translate-x-1/2 w-16 h-5 bg-red-100 border border-red-200 text-[10px] text-red-700 flex items-center justify-center font-bold rounded-none">
                FALSE
              </div>
            </div>

             {/* Node 4 (True Branch) */}
             <div className="absolute left-[50px] top-[550px] w-[200px] bg-background border border-border hover:border-primary shadow-md z-10 group transition-colors opacity-80">
              <div className="p-4 flex items-center gap-3">
                <div className="w-8 h-8 bg-purple-100 text-purple-600 flex items-center justify-center rounded-none">S</div>
                <div>
                  <p className="font-bold text-sm">Slack</p>
                  <p className="text-xs text-muted-foreground">Notify Manager</p>
                </div>
              </div>
            </div>

            {/* Node 5 (False Branch) */}
            <div className="absolute left-[250px] top-[550px] w-[200px] bg-background border border-border hover:border-primary shadow-md z-10 group transition-colors opacity-80">
              <div className="p-4 flex items-center gap-3">
                <div className="w-8 h-8 bg-green-100 text-green-600 flex items-center justify-center rounded-none">Q</div>
                <div>
                  <p className="font-bold text-sm">QuickBooks</p>
                  <p className="text-xs text-muted-foreground">Create Invoice</p>
                </div>
              </div>
            </div>

          </div>
        </main>

        {/* Right Panel - Properties */}
        <aside className="w-80 bg-background border-l border-border flex flex-col">
          <div className="p-4 border-b border-border">
            <h3 className="font-display font-bold text-lg">Configuration</h3>
          </div>
          <div className="p-6 space-y-6 overflow-y-auto flex-1">
            <div className="space-y-2">
              <label className="text-sm font-medium">Step Name</label>
              <input type="text" className="w-full p-2 border border-border bg-background focus:border-primary outline-none rounded-none" defaultValue="Extract Data with AI" />
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium">Model</label>
              <select className="w-full p-2 border border-border bg-background focus:border-primary outline-none rounded-none">
                <option>GPT-4o</option>
                <option>GPT-3.5 Turbo</option>
                <option>Claude 3.5 Sonnet</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">System Prompt</label>
              <textarea className="w-full p-2 border border-border bg-background focus:border-primary outline-none rounded-none h-32 text-sm font-mono" defaultValue="Extract the following fields from the invoice: Invoice Number, Date, Total Amount, Vendor Name." />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Output Variables</label>
              <div className="space-y-2">
                {['invoice_num', 'date', 'amount', 'vendor'].map(v => (
                  <div key={v} className="flex items-center justify-between p-2 bg-secondary/30 border border-border">
                    <span className="font-mono text-xs">{v}</span>
                    <span className="text-xs text-muted-foreground">String</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
