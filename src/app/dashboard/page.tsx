
import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Code2, CreditCard, Clock, CheckCircle2, AlertCircle, PlusCircle, ArrowRight } from "lucide-react"
import { ScoreMetric } from "@/components/ScoreMetric"

export default function DashboardPage() {
  // Mock data for the dashboard
  const recentAnalyses = [
    { id: "1", name: "next-saas-starter", status: "completed", score: 88, date: "2 hours ago" },
    { id: "2", name: "rust-api-gateway", status: "completed", score: 92, date: "1 day ago" },
    { id: "3", name: "ecommerce-platform", status: "analyzing", score: 0, date: "Just now" },
  ]

  const credits = { available: 12, total: 25 }

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-headline font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground">Welcome back. You have {credits.available} analysis credits remaining.</p>
        </div>
        <Button asChild className="shadow-lg">
          <Link href="/new-analysis">
            <PlusCircle className="mr-2 h-4 w-4" /> New Repository Analysis
          </Link>
        </Button>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Recent Analyses</CardTitle>
              <CardDescription>Your latest repository audit reports.</CardDescription>
            </div>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/history">View All</Link>
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentAnalyses.map((analysis) => (
                <Link key={analysis.id} href={`/analysis/${analysis.id}`}>
                  <div className="flex items-center justify-between p-4 rounded-xl border bg-white/50 hover:bg-white hover:shadow-md transition-all group cursor-pointer">
                    <div className="flex items-center gap-4">
                      <div className="p-2 bg-primary/5 rounded-lg text-primary">
                        <Code2 size={20} />
                      </div>
                      <div>
                        <p className="font-bold text-sm lg:text-base">{analysis.name}</p>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground mt-1">
                          <Clock size={12} />
                          <span>{analysis.date}</span>
                          <span className="h-1 w-1 bg-muted-foreground rounded-full" />
                          <span className="capitalize">{analysis.status}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      {analysis.status === "completed" ? (
                        <div className="text-right hidden sm:block">
                          <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Score</p>
                          <p className="text-lg font-bold">{analysis.score}%</p>
                        </div>
                      ) : (
                        <div className="animate-pulse flex items-center gap-2 text-muted-foreground">
                          <div className="h-2 w-2 bg-primary rounded-full animate-ping" />
                          <span className="text-xs font-medium">Analyzing...</span>
                        </div>
                      )}
                      <ArrowRight size={18} className="text-muted-foreground group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CreditCard className="h-5 w-5" /> Credits
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between text-sm mb-1">
                <span className="text-muted-foreground">Usage this month</span>
                <span className="font-bold">{credits.available} / {credits.total}</span>
              </div>
              <Progress value={(credits.available / credits.total) * 100} className="h-3" />
              <Button variant="outline" className="w-full mt-2 bg-white hover:bg-primary hover:text-primary-foreground transition-all">Buy More Credits</Button>
            </CardContent>
          </Card>

          <Card className="bg-primary text-primary-foreground overflow-hidden relative">
            <CardHeader>
              <CardTitle>Pro Plan Features</CardTitle>
              <CardDescription className="text-primary-foreground/70">Unlock full security audits.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 size={16} />
                <span>Unlimited Private Repos</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 size={16} />
                <span>Advanced Security Scanning</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 size={16} />
                <span>Team Collaboration</span>
              </div>
              <Button className="w-full mt-4 bg-white text-primary hover:bg-white/90">Upgrade Now</Button>
            </CardContent>
            {/* Abstract decoration */}
            <div className="absolute -right-4 -bottom-4 opacity-10">
              <ShieldCheck size={120} />
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}

function ShieldCheck(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  )
}
