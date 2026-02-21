
'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { CreditCard, Zap, CheckCircle2, History as HistoryIcon } from "lucide-react"

export default function BillingPage() {
  const plans = [
    { name: "Free", price: "$0", features: ["3 Private Repos", "Basic Insights", "Community Support"], current: true },
    { name: "Pro", price: "$49", features: ["Unlimited Repos", "Advanced Security", "Priority Support", "PDF Reports"], current: false },
    { name: "Enterprise", price: "Custom", features: ["SSO", "Custom AI Models", "Dedicated Account Manager"], current: false },
  ]

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div>
        <h1 className="text-3xl font-headline font-bold">Billing & Credits</h1>
        <p className="text-muted-foreground">Manage your subscription and purchase analysis credits.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {plans.map((plan) => (
          <Card key={plan.name} className={`relative flex flex-col ${plan.current ? 'border-primary border-2 shadow-lg' : ''}`}>
            {plan.current && <Badge className="absolute -top-3 left-1/2 -translate-x-1/2">Current Plan</Badge>}
            <CardHeader>
              <CardTitle>{plan.name}</CardTitle>
              <div className="text-3xl font-bold mt-2">{plan.price} <span className="text-sm text-muted-foreground font-normal">/mo</span></div>
              <CardDescription>Perfect for {plan.name === 'Free' ? 'getting started' : plan.name === 'Pro' ? 'growing teams' : 'large organizations'}.</CardDescription>
            </CardHeader>
            <CardContent className="flex-1">
              <ul className="space-y-2">
                {plan.features.map(f => (
                  <li key={f} className="flex items-center gap-2 text-sm">
                    <CheckCircle2 size={16} className="text-emerald-500" />
                    {f}
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter>
              <Button className="w-full" variant={plan.current ? "outline" : "default"} disabled={plan.current}>
                {plan.current ? 'Current Plan' : 'Upgrade Plan'}
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><CreditCard size={20} /> Payment Method</CardTitle>
        </CardHeader>
        <CardContent className="flex justify-between items-center bg-muted/30 p-6 rounded-xl border border-dashed">
          <div className="flex items-center gap-4">
            <div className="bg-white p-2 rounded border"><CreditCard size={24} /></div>
            <div>
              <p className="font-bold">Visa ending in 4242</p>
              <p className="text-xs text-muted-foreground">Expires 12/26</p>
            </div>
          </div>
          <Button variant="ghost">Edit</Button>
        </CardContent>
      </Card>
    </div>
  )
}
