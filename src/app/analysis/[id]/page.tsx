
"use client"

import { useState, useEffect } from "react"
import { useParams } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { 
  ShieldAlert, 
  Code, 
  Zap, 
  BarChart, 
  CheckCircle2, 
  AlertTriangle, 
  FileText, 
  Layers, 
  ArrowLeft,
  Download,
  Share2
} from "lucide-react"
import { ScoreMetric } from "@/components/ScoreMetric"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function AnalysisDetailPage() {
  const { id } = useParams()
  const [activeTab, setActiveTab] = useState("summary")

  // Mock report data
  const report = {
    name: "next-saas-starter",
    date: "May 12, 2024",
    summary: "This codebase implements a modern SaaS architecture using Next.js 14 and Server Components. It demonstrates strong adherence to modular patterns but has some scalability concerns in the database layer.",
    scores: {
      maintainability: 82,
      security: 74,
      scalability: 65,
      readiness: 88
    },
    recommendations: [
      { priority: "High", area: "Security", description: "Insecure JWT handling detected in auth middleware.", action: "Migrate to HttpOnly cookies for session storage." },
      { priority: "Medium", area: "Performance", description: "Unoptimized image rendering on the home page.", action: "Use next/image with proper sizes attribute." },
      { priority: "Low", area: "Maintainability", description: "Large component files (> 300 lines) detected.", action: "Refactor complex UI logic into separate hooks." }
    ]
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-1000">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" asChild>
            <Link href="/dashboard"><ArrowLeft size={20} /></Link>
          </Button>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-3xl font-headline font-bold">{report.name}</h1>
              <Badge variant="secondary">v1.2.0</Badge>
            </div>
            <p className="text-muted-foreground text-sm">Analysis completed on {report.date}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="bg-white"><Download className="mr-2 h-4 w-4" /> PDF Report</Button>
          <Button variant="outline" size="sm" className="bg-white"><Share2 className="mr-2 h-4 w-4" /> Share</Button>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <ScoreMetric label="Maintainability" score={report.scores.maintainability} />
        <ScoreMetric label="Security" score={report.scores.security} />
        <ScoreMetric label="Scalability" score={report.scores.scalability} />
        <ScoreMetric label="Prod Readiness" score={report.scores.readiness} />
      </div>

      <Tabs defaultValue="summary" className="w-full" onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-4 lg:w-[600px] mb-8">
          <TabsTrigger value="summary">Summary</TabsTrigger>
          <TabsTrigger value="architecture">Architecture</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
          <TabsTrigger value="recommendations">Recommendations</TabsTrigger>
        </TabsList>

        <TabsContent value="summary" className="space-y-6">
          <div className="grid lg:grid-cols-3 gap-8">
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><FileText className="h-5 w-5" /> Executive Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-lg leading-relaxed">{report.summary}</p>
                <div className="p-4 bg-muted/50 rounded-xl border italic text-sm">
                  "The project exhibits a high level of technical maturity, particularly in its use of TypeScript and modern React patterns. However, the identified security vulnerabilities require immediate attention before production deployment."
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-sm uppercase tracking-widest text-muted-foreground">Quick Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center py-2 border-b">
                  <span className="text-sm font-medium">Files Analyzed</span>
                  <span className="font-bold">142</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b">
                  <span className="text-sm font-medium">Lines of Code</span>
                  <span className="font-bold">12,402</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b">
                  <span className="text-sm font-medium">Test Coverage</span>
                  <span className="font-bold text-amber-500">~64%</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="text-sm font-medium">Complexity</span>
                  <span className="font-bold text-emerald-500">Medium</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="security">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-destructive">
                <ShieldAlert className="h-5 w-5" /> Vulnerability Assessment
              </CardTitle>
              <CardDescription>AI-identified security risks based on static and contextual analysis.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { severity: "High", title: "Insecure JWT Storage", desc: "Detected localStorage usage for sensitive auth tokens." },
                  { severity: "Medium", title: "Permissive CORS Policy", desc: "Wildcard CORS headers found in api/config.ts." },
                  { severity: "Low", title: "Dependency Vulnerability", desc: "Package 'axios' version 0.21.1 has known CVE." }
                ].map((v, i) => (
                  <div key={i} className="flex gap-4 p-4 rounded-xl border bg-white/50">
                    <div className={`mt-1 h-2 w-2 rounded-full shrink-0 ${v.severity === 'High' ? 'bg-destructive' : v.severity === 'Medium' ? 'bg-amber-500' : 'bg-primary'}`} />
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-sm">{v.title}</span>
                        <Badge variant={v.severity === 'High' ? 'destructive' : 'secondary'} className="text-[10px] h-4">{v.severity}</Badge>
                      </div>
                      <p className="text-xs text-muted-foreground">{v.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="recommendations">
          <div className="space-y-6">
            <h3 className="text-xl font-bold px-1">Actionable Improvements</h3>
            <div className="grid gap-4">
              {report.recommendations.map((rec, i) => (
                <Card key={i} className="hover:shadow-md transition-shadow border-l-4 border-l-primary">
                  <CardHeader className="pb-2">
                    <div className="flex justify-between items-start">
                      <Badge className={rec.priority === 'High' ? 'bg-destructive' : 'bg-primary'}>{rec.priority} Priority</Badge>
                      <span className="text-xs font-bold uppercase tracking-tighter text-muted-foreground">{rec.area}</span>
                    </div>
                    <CardTitle className="text-lg mt-2">{rec.description}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center gap-2 p-3 bg-muted rounded-lg border border-dashed border-primary/20">
                      <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                      <span className="text-sm font-medium">Action: {rec.action}</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="architecture">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Layers className="h-5 w-5" /> Architectural Pattern Analysis</CardTitle>
            </CardHeader>
            <CardContent className="prose prose-sm max-w-none prose-slate">
              <p>The codebase utilizes a <strong>Feature-Based Directory Structure</strong>, which is excellent for scalability. We identified the following core patterns:</p>
              <ul>
                <li><strong>Hexagonal Architecture:</strong> Clear separation between business logic and infrastructure in the <code>/lib</code> directory.</li>
                <li><strong>CQRS Lite:</strong> Distinct handling of data fetching (Server Components) and data mutation (Server Actions).</li>
                <li><strong>Dependency Injection:</strong> Effective use of Context API for theme and auth states.</li>
              </ul>
              <div className="mt-8 p-6 bg-primary/5 rounded-2xl border border-primary/10">
                <h4 className="text-primary font-bold mb-2 flex items-center gap-2"><Sparkles className="h-4 w-4" /> AI Insight</h4>
                <p className="text-sm m-0">"We noticed a tight coupling between your database schema and UI components. Consider implementing a Data Transfer Object (DTO) layer to isolate changes in your data model from your presentation layer."</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

function Sparkles(props: any) {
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
      <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
      <path d="M5 3v4" />
      <path d="M19 17v4" />
      <path d="M3 5h4" />
      <path d="M17 19h4" />
    </svg>
  )
}
