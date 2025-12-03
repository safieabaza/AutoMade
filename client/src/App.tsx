import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";

// Pages
import Home from "./pages/Home";
import Pricing from "./pages/Pricing";
import DashboardOverview from "./pages/dashboard/Overview";
import Workflows from "./pages/dashboard/Workflows";
import Builder from "./pages/dashboard/Builder";
import Analytics from "./pages/dashboard/Analytics";
import Integrations from "./pages/dashboard/Integrations";

function Router() {
  return (
    <Switch>
      {/* Marketing Site */}
      <Route path="/" component={Home} />
      <Route path="/pricing" component={Pricing} />
      
      {/* Dashboard App */}
      <Route path="/dashboard" component={DashboardOverview} />
      <Route path="/dashboard/workflows" component={Workflows} />
      <Route path="/dashboard/builder" component={Builder} />
      <Route path="/dashboard/analytics" component={Analytics} />
      <Route path="/dashboard/integrations" component={Integrations} />
      
      {/* Fallbacks */}
      <Route path="/404" component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
