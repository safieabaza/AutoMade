import DashboardLayout from "@/components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Plus, Search, Filter, MoreHorizontal, Play, Pause, Edit } from "lucide-react";
import { Link } from "wouter";

const workflows = [
  { id: 1, name: "Invoice Processing", dept: "Finance", status: "Active", lastRun: "2 mins ago", runs: 1240 },
  { id: 2, name: "New Employee Onboarding", dept: "HR", status: "Active", lastRun: "1 day ago", runs: 45 },
  { id: 3, name: "Lead Scoring & Routing", dept: "Marketing", status: "Paused", lastRun: "5 hours ago", runs: 890 },
  { id: 4, name: "Support Ticket Triage", dept: "Support", status: "Active", lastRun: "10 mins ago", runs: 3400 },
  { id: 5, name: "Inventory Sync", dept: "Operations", status: "Active", lastRun: "1 hour ago", runs: 560 },
  { id: 6, name: "Social Media Posting", dept: "Marketing", status: "Draft", lastRun: "-", runs: 0 },
];

export default function Workflows() {
  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-display font-bold tracking-tight">Workflows</h1>
            <p className="text-muted-foreground">Manage and monitor your automation pipelines.</p>
          </div>
          <Link href="/dashboard/builder">
            <Button className="bg-primary hover:bg-primary/90 rounded-none font-display font-medium">
              <Plus className="mr-2 h-4 w-4" /> Create Workflow
            </Button>
          </Link>
        </div>

        <div className="flex items-center gap-4">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Search workflows..." 
              className="pl-10 rounded-none border-border focus:border-primary"
            />
          </div>
          <Button variant="outline" className="rounded-none border-2 gap-2">
            <Filter className="h-4 w-4" /> Filter
          </Button>
        </div>

        <div className="border border-border bg-card shadow-sm">
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent border-b border-border">
                <TableHead className="font-display font-bold text-foreground">Name</TableHead>
                <TableHead className="font-display font-bold text-foreground">Department</TableHead>
                <TableHead className="font-display font-bold text-foreground">Status</TableHead>
                <TableHead className="font-display font-bold text-foreground">Last Run</TableHead>
                <TableHead className="font-display font-bold text-foreground text-right">Total Runs</TableHead>
                <TableHead className="w-[50px]"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {workflows.map((workflow) => (
                <TableRow key={workflow.id} className="hover:bg-secondary/30 border-b border-border/50">
                  <TableCell className="font-medium">
                    <div className="flex flex-col">
                      <span className="text-base">{workflow.name}</span>
                      <span className="text-xs text-muted-foreground font-mono">{`ID: WF-${workflow.id.toString().padStart(4, '0')}`}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className="rounded-none font-normal border-border bg-secondary/50">
                      {workflow.dept}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge 
                      className={`rounded-none font-normal ${
                        workflow.status === 'Active' ? 'bg-green-100 text-green-700 hover:bg-green-100' : 
                        workflow.status === 'Paused' ? 'bg-yellow-100 text-yellow-700 hover:bg-yellow-100' : 
                        'bg-gray-100 text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      {workflow.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-muted-foreground font-mono text-sm">{workflow.lastRun}</TableCell>
                  <TableCell className="text-right font-mono text-sm">{workflow.runs.toLocaleString()}</TableCell>
                  <TableCell>
                    <div className="flex items-center justify-end gap-2">
                      <Button variant="ghost" size="icon" className="h-8 w-8 rounded-none hover:bg-secondary">
                        {workflow.status === 'Active' ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                      </Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8 rounded-none hover:bg-secondary">
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8 rounded-none hover:bg-secondary">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </DashboardLayout>
  );
}
