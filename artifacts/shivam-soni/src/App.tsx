import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import StratIQ from "@/pages/StratIQ";
import BusinessDiligence from "@/pages/services/BusinessDiligence";
import EquityResearch from "@/pages/services/EquityResearch";
import MarketAnalysis from "@/pages/services/MarketAnalysis";
import ResearchPaper from "@/pages/services/ResearchPaper";

const queryClient = new QueryClient();

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/stratiq" component={StratIQ} />
      <Route path="/services/business-diligence" component={BusinessDiligence} />
      <Route path="/services/equity-research" component={EquityResearch} />
      <Route path="/services/market-analysis" component={MarketAnalysis} />
      <Route path="/services/research-paper-writing" component={ResearchPaper} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
