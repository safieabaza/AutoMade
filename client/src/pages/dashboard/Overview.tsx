import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowUpRight, Clock, Zap, AlertCircle, CheckCircle2, MoreHorizontal } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell } from 'recharts';

const data = [
  { name: 'Mon', value: 400 },
  { name: 'Tue', value: 300 },
  { name: 'Wed', value: 600 },
  { name: 'Thu', value: 800 },
  { name: 'Fri', value: 500 },
  { name: 'Sat', value: 900 },
  { name: 'Sun', value: 700 },
];

const deptData = [
  { name: 'HR', value: 35, color: 'var(--chart-1)' },
  { name: 'Marketing', value: 25, color: 'var(--chart-2)' },
  { name: 'Ops', value: 20, color: 'var(--chart-3)' },
  { name: 'Sales', value: 15, color: 'var(--chart-4)' },
  { name: 'IT', value: 5, color: 'var(--chart-5)' },
];

export default function DashboardOverview() {
  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-display font-bold tracking-tight">Dashboard</h1>
            <p className="text-muted-foreground">Welcome back, Alex. Here's what's happening today.</p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" className="rounded-none border-2">Download Report</Button>
            <Button className="bg-primary hover:bg-primary/90 rounded-none">
              <Zap className="mr-2 h-4 w-4" /> New Automation
            </Button>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card className="rounded-none border-l-4 border-l-primary shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium font-mono uppercase tracking-wider text-muted-foreground">
                Active Automations
              </CardTitle>
              <Zap className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold font-display">24</div>
              <p className="text-xs text-muted-foreground mt-1 flex items-center">
                <span className="text-green-600 flex items-center font-medium mr-1">
                  <ArrowUpRight className="h-3 w-3 mr-0.5" /> +12%
                </span>
                from last month
              </p>
            </CardContent>
          </Card>
          <Card className="rounded-none border-l-4 border-l-accent shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium font-mono uppercase tracking-wider text-muted-foreground">
                Tasks Automated
              </CardTitle>
              <CheckCircle2 className="h-4 w-4 text-accent" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold font-display">12,450</div>
              <p className="text-xs text-muted-foreground mt-1 flex items-center">
                <span className="text-green-600 flex items-center font-medium mr-1">
                  <ArrowUpRight className="h-3 w-3 mr-0.5" /> +8.5%
                </span>
                this week
              </p>
            </CardContent>
          </Card>
          <Card className="rounded-none border-l-4 border-l-blue-800 shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium font-mono uppercase tracking-wider text-muted-foreground">
                Hours Saved
              </CardTitle>
              <Clock className="h-4 w-4 text-blue-800" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold font-display">845h</div>
              <p className="text-xs text-muted-foreground mt-1 flex items-center">
                <span className="text-green-600 flex items-center font-medium mr-1">
                  <ArrowUpRight className="h-3 w-3 mr-0.5" /> +24%
                </span>
                efficiency gain
              </p>
            </CardContent>
          </Card>
          <Card className="rounded-none border-l-4 border-l-green-600 shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium font-mono uppercase tracking-wider text-muted-foreground">
                Error Reduction
              </CardTitle>
              <AlertCircle className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold font-display">99.9%</div>
              <p className="text-xs text-muted-foreground mt-1 flex items-center">
                <span className="text-green-600 flex items-center font-medium mr-1">
                  <ArrowUpRight className="h-3 w-3 mr-0.5" /> +0.4%
                </span>
                accuracy rate
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
          {/* Main Chart */}
          <Card className="col-span-4 rounded-none shadow-sm">
            <CardHeader>
              <CardTitle className="font-display">Automation Activity</CardTitle>
            </CardHeader>
            <CardContent className="pl-2">
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="var(--primary)" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="name" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `${value}`} />
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" />
                    <Tooltip 
                      contentStyle={{ backgroundColor: 'var(--background)', borderColor: 'var(--border)', borderRadius: '0px' }}
                      itemStyle={{ color: 'var(--foreground)' }}
                    />
                    <Area type="monotone" dataKey="value" stroke="var(--primary)" strokeWidth={2} fillOpacity={1} fill="url(#colorValue)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Department Distribution */}
          <Card className="col-span-3 rounded-none shadow-sm">
            <CardHeader>
              <CardTitle className="font-display">Usage by Department</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={deptData} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                    <XAxis type="number" hide />
                    <YAxis dataKey="name" type="category" width={80} tickLine={false} axisLine={false} fontSize={12} />
                    <Tooltip cursor={{fill: 'transparent'}} contentStyle={{ borderRadius: '0px' }} />
                    <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={32}>
                      {deptData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Activity Feed */}
        <Card className="rounded-none shadow-sm">
          <CardHeader>
            <CardTitle className="font-display">Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-8">
              {[
                { action: "Workflow 'Invoice Processing' completed", time: "2 minutes ago", status: "success" },
                { action: "New lead added to CRM via 'Web Form'", time: "15 minutes ago", status: "success" },
                { action: "Error in 'Daily Report' generation", time: "1 hour ago", status: "error" },
                { action: "User 'Sarah' updated 'HR Onboarding' flow", time: "3 hours ago", status: "info" },
                { action: "System maintenance scheduled", time: "5 hours ago", status: "warning" },
              ].map((item, i) => (
                <div key={i} className="flex items-center">
                  <div className={`w-2 h-2 rounded-full mr-4 ${
                    item.status === 'success' ? 'bg-green-500' : 
                    item.status === 'error' ? 'bg-red-500' : 
                    item.status === 'warning' ? 'bg-yellow-500' : 'bg-blue-500'
                  }`} />
                  <div className="space-y-1 flex-1">
                    <p className="text-sm font-medium leading-none">{item.action}</p>
                    <p className="text-xs text-muted-foreground">{item.time}</p>
                  </div>
                  <Button variant="ghost" size="icon" className="h-8 w-8 rounded-none">
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
