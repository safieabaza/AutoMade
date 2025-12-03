import DashboardLayout from "@/components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Search, Check, Plus } from "lucide-react";

const integrations = [
  { name: "Salesforce", category: "CRM", status: "Connected", icon: "☁️", desc: "Sync leads, contacts, and opportunities." },
  { name: "Slack", category: "Communication", status: "Connected", icon: "💬", desc: "Send notifications and alerts to channels." },
  { name: "Gmail", category: "Email", status: "Connected", icon: "📧", desc: "Trigger workflows from new emails." },
  { name: "Stripe", category: "Payment", status: "Not Connected", icon: "💳", desc: "Process payments and handle subscriptions." },
  { name: "Notion", category: "Productivity", status: "Not Connected", icon: "📝", desc: "Create pages and manage databases." },
  { name: "Shopify", category: "E-commerce", status: "Not Connected", icon: "🛍️", desc: "Automate order processing and inventory." },
  { name: "QuickBooks", category: "Finance", status: "Not Connected", icon: "💰", desc: "Manage invoices and expenses automatically." },
  { name: "HubSpot", category: "CRM", status: "Not Connected", icon: "🟠", desc: "Marketing automation and CRM sync." },
];

export default function Integrations() {
  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-display font-bold tracking-tight">Integrations</h1>
            <p className="text-muted-foreground">Connect your favorite tools to Automade.</p>
          </div>
          <Button className="bg-primary hover:bg-primary/90 rounded-none font-display font-medium">
            <Plus className="mr-2 h-4 w-4" /> Request Integration
          </Button>
        </div>

        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search integrations..." 
            className="pl-10 rounded-none border-border focus:border-primary"
          />
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {integrations.map((item) => (
            <Card key={item.name} className="rounded-none shadow-sm hover:shadow-md transition-shadow border-border group">
              <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-2">
                <div className="w-12 h-12 bg-secondary rounded-none flex items-center justify-center text-2xl border border-border group-hover:border-primary transition-colors">
                  {item.icon}
                </div>
                {item.status === 'Connected' && (
                  <Badge variant="secondary" className="bg-green-100 text-green-700 hover:bg-green-100 rounded-none font-normal">
                    <Check className="w-3 h-3 mr-1" /> Connected
                  </Badge>
                )}
              </CardHeader>
              <CardContent className="pt-4">
                <h3 className="font-display font-bold text-lg mb-1">{item.name}</h3>
                <p className="text-sm text-muted-foreground mb-3">{item.category}</p>
                <p className="text-sm leading-relaxed">{item.desc}</p>
              </CardContent>
              <CardFooter>
                {item.status === 'Connected' ? (
                  <Button variant="outline" className="w-full rounded-none border-border hover:bg-destructive hover:text-destructive-foreground hover:border-destructive transition-colors">
                    Disconnect
                  </Button>
                ) : (
                  <Button variant="outline" className="w-full rounded-none border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground font-bold">
                    Connect
                  </Button>
                )}
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
