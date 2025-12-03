import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, Legend } from 'recharts';
import { Download, Calendar } from "lucide-react";

const performanceData = [
  { name: 'Jan', success: 4000, failed: 240 },
  { name: 'Feb', success: 3000, failed: 139 },
  { name: 'Mar', success: 2000, failed: 980 },
  { name: 'Apr', success: 2780, failed: 390 },
  { name: 'May', success: 1890, failed: 480 },
  { name: 'Jun', success: 2390, failed: 380 },
  { name: 'Jul', success: 3490, failed: 430 },
];

const timeSavedData = [
  { name: 'Week 1', hours: 120 },
  { name: 'Week 2', hours: 132 },
  { name: 'Week 3', hours: 101 },
  { name: 'Week 4', hours: 154 },
];

export default function Analytics() {
  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-display font-bold tracking-tight">Analytics</h1>
            <p className="text-muted-foreground">Deep dive into your automation performance metrics.</p>
          </div>
          <div className="flex gap-3">
            <Select defaultValue="30d">
              <SelectTrigger className="w-[180px] rounded-none border-2">
                <Calendar className="mr-2 h-4 w-4" />
                <SelectValue placeholder="Select range" />
              </SelectTrigger>
              <SelectContent className="rounded-none">
                <SelectItem value="7d">Last 7 days</SelectItem>
                <SelectItem value="30d">Last 30 days</SelectItem>
                <SelectItem value="90d">Last 3 months</SelectItem>
                <SelectItem value="1y">Last year</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" className="rounded-none border-2">
              <Download className="mr-2 h-4 w-4" /> Export CSV
            </Button>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <Card className="rounded-none shadow-sm">
            <CardHeader>
              <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Total Executions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold font-display">24,592</div>
              <p className="text-xs text-muted-foreground mt-1">+12% from last period</p>
            </CardContent>
          </Card>
          <Card className="rounded-none shadow-sm">
            <CardHeader>
              <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Success Rate</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold font-display text-green-600">98.2%</div>
              <p className="text-xs text-muted-foreground mt-1">+0.5% from last period</p>
            </CardContent>
          </Card>
          <Card className="rounded-none shadow-sm">
            <CardHeader>
              <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Avg. Execution Time</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold font-display">1.2s</div>
              <p className="text-xs text-muted-foreground mt-1">-0.3s from last period</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          <Card className="rounded-none shadow-sm">
            <CardHeader>
              <CardTitle className="font-display">Execution Status Trend</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[350px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={performanceData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" />
                    <XAxis dataKey="name" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                    <Tooltip 
                      cursor={{fill: 'var(--secondary)'}}
                      contentStyle={{ backgroundColor: 'var(--background)', borderColor: 'var(--border)', borderRadius: '0px' }}
                    />
                    <Legend />
                    <Bar dataKey="success" name="Successful Runs" stackId="a" fill="var(--primary)" radius={[0, 0, 0, 0]} />
                    <Bar dataKey="failed" name="Failed Runs" stackId="a" fill="var(--destructive)" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-none shadow-sm">
            <CardHeader>
              <CardTitle className="font-display">Time Saved (Hours)</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[350px]">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={timeSavedData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" />
                    <XAxis dataKey="name" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: 'var(--background)', borderColor: 'var(--border)', borderRadius: '0px' }}
                    />
                    <Line type="monotone" dataKey="hours" stroke="var(--accent)" strokeWidth={3} dot={{ r: 4, fill: 'var(--accent)' }} activeDot={{ r: 8 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
