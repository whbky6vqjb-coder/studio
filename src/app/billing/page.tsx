'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { CreditCard, Zap, CheckCircle2, History as HistoryIcon } from "lucide-react"

export default function BillingPage() {
  const plans = [
    { name: "Gratuit", price: "0€", features: ["3 Dépôts Privés", "Insights Basiques", "Support Communauté"], current: true },
    { name: "Pro", price: "49€", features: ["Dépôts Illimités", "Sécurité Avancée", "Support Prioritaire", "Rapports PDF"], current: false },
    { name: "Entreprise", price: "Sur Devis", features: ["SSO", "Modèles IA Custom", "Account Manager Dédié"], current: false },
  ]

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div>
        <h1 className="text-3xl font-headline font-bold">Facturation & Crédits</h1>
        <p className="text-muted-foreground">Gérez votre abonnement et achetez des crédits d&apos;analyse.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {plans.map((plan) => (
          <Card key={plan.name} className={`relative flex flex-col ${plan.current ? 'border-primary border-2 shadow-lg' : ''}`}>
            {plan.current && <Badge className="absolute -top-3 left-1/2 -translate-x-1/2">Plan Actuel</Badge>}
            <CardHeader>
              <CardTitle>{plan.name}</CardTitle>
              <div className="text-3xl font-bold mt-2">{plan.price} <span className="text-sm text-muted-foreground font-normal">/mois</span></div>
              <CardDescription>Parfait pour {plan.name === 'Gratuit' ? 'débuter' : plan.name === 'Pro' ? 'les équipes en croissance' : 'les grandes organisations'}.</CardDescription>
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
                {plan.current ? 'Plan Actuel' : 'Changer de Plan'}
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><CreditCard size={20} /> Moyen de Paiement</CardTitle>
        </CardHeader>
        <CardContent className="flex justify-between items-center bg-muted/30 p-6 rounded-xl border border-dashed">
          <div className="flex items-center gap-4">
            <div className="bg-white p-2 rounded border"><CreditCard size={24} /></div>
            <div>
              <p className="font-bold">Visa se terminant par 4242</p>
              <p className="text-xs text-muted-foreground">Expire le 12/26</p>
            </div>
          </div>
          <Button variant="ghost">Modifier</Button>
        </CardContent>
      </Card>
    </div>
  )
}
