import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import { Link } from "wouter";

export default function Pricing() {
  return (
    <Layout>
      <div className="bg-secondary/30 py-24">
        <div className="container">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h1 className="text-5xl font-display font-bold mb-6">Simple, Transparent Pricing</h1>
            <p className="text-xl text-muted-foreground">Choose the plan that fits your automation needs. Scale as you grow.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Starter Plan */}
            <div className="bg-background border border-border p-8 flex flex-col hover:border-primary transition-colors relative group">
              <h3 className="text-2xl font-display font-bold mb-2">Starter</h3>
              <p className="text-muted-foreground mb-6">For small teams getting started.</p>
              <div className="mb-8">
                <span className="text-4xl font-bold font-display">$49</span>
                <span className="text-muted-foreground">/month</span>
              </div>
              <Button variant="outline" className="w-full mb-8 rounded-none border-2 font-display font-bold">Get Started</Button>
              <ul className="space-y-4 flex-1">
                {[
                  "5 Active Workflows",
                  "1,000 Tasks/month",
                  "Basic Integrations",
                  "Email Support",
                  "1 User Seat"
                ].map((feature) => (
                  <li key={feature} className="flex items-center gap-3 text-sm">
                    <Check className="w-4 h-4 text-primary" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            {/* Growth Plan */}
            <div className="bg-background border-2 border-primary p-8 flex flex-col relative shadow-xl scale-105 z-10">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-white px-4 py-1 text-xs font-bold uppercase tracking-wider">
                Most Popular
              </div>
              <h3 className="text-2xl font-display font-bold mb-2 text-primary">Growth</h3>
              <p className="text-muted-foreground mb-6">For scaling businesses.</p>
              <div className="mb-8">
                <span className="text-4xl font-bold font-display">$149</span>
                <span className="text-muted-foreground">/month</span>
              </div>
              <Button className="w-full mb-8 rounded-none bg-primary hover:bg-primary/90 font-display font-bold">Start Free Trial</Button>
              <ul className="space-y-4 flex-1">
                {[
                  "20 Active Workflows",
                  "10,000 Tasks/month",
                  "Premium Integrations",
                  "Priority Support",
                  "5 User Seats",
                  "Advanced Analytics"
                ].map((feature) => (
                  <li key={feature} className="flex items-center gap-3 text-sm font-medium">
                    <Check className="w-4 h-4 text-accent" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            {/* Enterprise Plan */}
            <div className="bg-background border border-border p-8 flex flex-col hover:border-primary transition-colors relative group">
              <h3 className="text-2xl font-display font-bold mb-2">Enterprise</h3>
              <p className="text-muted-foreground mb-6">For large organizations.</p>
              <div className="mb-8">
                <span className="text-4xl font-bold font-display">Custom</span>
              </div>
              <Button variant="outline" className="w-full mb-8 rounded-none border-2 font-display font-bold">Contact Sales</Button>
              <ul className="space-y-4 flex-1">
                {[
                  "Unlimited Workflows",
                  "Unlimited Tasks",
                  "Custom Integrations",
                  "Dedicated Success Manager",
                  "SSO & Advanced Security",
                  "SLA Guarantee"
                ].map((feature) => (
                  <li key={feature} className="flex items-center gap-3 text-sm">
                    <Check className="w-4 h-4 text-primary" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-24 text-center">
            <h3 className="text-2xl font-display font-bold mb-8">Compare Features</h3>
            <div className="overflow-x-auto">
              <table className="w-full max-w-4xl mx-auto text-left border-collapse">
                <thead>
                  <tr className="border-b-2 border-border">
                    <th className="py-4 px-6 font-display font-bold">Feature</th>
                    <th className="py-4 px-6 font-display font-bold text-center">Starter</th>
                    <th className="py-4 px-6 font-display font-bold text-center text-primary">Growth</th>
                    <th className="py-4 px-6 font-display font-bold text-center">Enterprise</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["Workflow Builder", "Basic", "Advanced", "Advanced + Custom Logic"],
                    ["Data Retention", "30 Days", "1 Year", "Unlimited"],
                    ["API Access", "Limited", "Full", "Full + Custom Endpoints"],
                    ["Support", "Email", "Priority Email + Chat", "24/7 Phone + Dedicated Agent"],
                    ["Onboarding", "Self-serve", "Group Webinar", "Dedicated Onboarding Team"]
                  ].map(([feature, starter, growth, enterprise], i) => (
                    <tr key={i} className="border-b border-border hover:bg-secondary/20">
                      <td className="py-4 px-6 font-medium">{feature}</td>
                      <td className="py-4 px-6 text-center text-muted-foreground">{starter}</td>
                      <td className="py-4 px-6 text-center font-medium text-primary">{growth}</td>
                      <td className="py-4 px-6 text-center text-muted-foreground">{enterprise}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
