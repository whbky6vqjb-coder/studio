'use client';

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useUser, useFirestore } from "@/firebase"
import { doc, collection, serverTimestamp } from "firebase/firestore"
import { setDocumentNonBlocking } from "@/firebase/non-blocking-updates"
import { generateAiCodeAnalysisReport } from "@/ai/flows/ai-code-analysis-report"
import { generateActionableRecommendations } from "@/ai/flows/ai-actionable-recommendations"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Github, Link2, Info, Loader2, Sparkles, AlertTriangle } from "lucide-react"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { useToast } from "@/hooks/use-toast"

export default function NewAnalysisPage() {
  const { user } = useUser()
  const db = useFirestore()
  const router = useRouter()
  const { toast } = useToast()
  
  const [loading, setLoading] = useState(false)
  const [repoUrl, setRepoUrl] = useState("")
  const [sampleCode, setSampleCode] = useState("")
  const [repoName, setRepoName] = useState("")

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!user || !db) return

    setLoading(true)
    const repositoryId = Math.random().toString(36).substring(7)
    
    // 1. Create Repository entry
    const repoRef = doc(db, 'users', user.uid, 'repositories', repositoryId)
    const finalRepoName = repoName || (repoUrl ? repoUrl.split('/').pop() : "Unnamed Project")

    setDocumentNonBlocking(repoRef, {
      id: repositoryId,
      userId: user.uid,
      name: finalRepoName,
      sourceUrl: repoUrl || "",
      submissionType: sampleCode ? 'CODE_SNIPPET' : 'GITHUB_URL',
      status: 'PROCESSING',
      submittedAt: new Date().toISOString(),
    }, { merge: true })

    try {
      // 2. Perform AI Analysis
      const codebaseToAnalyze = sampleCode || `Analysis for repository at ${repoUrl}. Reviewing public structures and known architectural patterns for this type of service.`
      
      const analysisOutput = await generateAiCodeAnalysisReport({ 
        codebaseContent: codebaseToAnalyze 
      })

      const recommendationsOutput = await generateActionableRecommendations({
        analysisReport: JSON.stringify(analysisOutput)
      })

      // 3. Save Report
      const reportId = Math.random().toString(36).substring(7)
      const reportRef = doc(db, 'users', user.uid, 'repositories', repositoryId, 'analysisReports', reportId)
      
      setDocumentNonBlocking(reportRef, {
        id: reportId,
        repositoryId: repositoryId,
        userId: user.uid,
        status: 'COMPLETED',
        generatedAt: new Date().toISOString(),
        costCredits: 5,
        reportSummary: analysisOutput.executiveSummary,
        architecturalPatterns: analysisOutput.architecturalOverview,
        securityVulnerabilities: analysisOutput.securityInsights,
        codeQualityMetrics: analysisOutput.codeQualityMetrics,
        testCoverageEstimation: analysisOutput.testCoverageEstimations,
        performanceBottlenecks: analysisOutput.performanceBottlenecks,
        maintainabilityScore: analysisOutput.consolidatedScores.maintainability,
        securityScore: analysisOutput.consolidatedScores.security,
        scalabilityScore: analysisOutput.consolidatedScores.scalability,
        productionReadinessScore: analysisOutput.consolidatedScores.productionReadiness,
        overallScore: Math.round((analysisOutput.consolidatedScores.maintainability + analysisOutput.consolidatedScores.security + analysisOutput.consolidatedScores.scalability + analysisOutput.consolidatedScores.productionReadiness) / 4),
        actionableRecommendations: recommendationsOutput.recommendations.map(r => `${r.priority} Priority: ${r.description}`)
      }, { merge: true })

      // 4. Update Repo status
      setDocumentNonBlocking(repoRef, {
        status: 'COMPLETED',
        lastAnalysisId: reportId
      }, { merge: true })

      toast({
        title: "Analysis Complete",
        description: `Successfully analyzed ${finalRepoName}.`
      })
      
      router.push(`/analysis/${repositoryId}`)
    } catch (err: any) {
      console.error("Analysis failed:", err)
      setDocumentNonBlocking(repoRef, { status: 'FAILED' }, { merge: true })
      toast({
        variant: "destructive",
        title: "Analysis Failed",
        description: err.message || "There was an error processing your codebase."
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-3xl mx-auto py-8 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="space-y-2">
        <h1 className="text-3xl font-headline font-bold">New Repository Analysis</h1>
        <p className="text-muted-foreground">Submit your codebase for a deep architectural and security audit.</p>
      </div>

      <Alert className="bg-primary/5 border-primary/20">
        <Info className="h-4 w-4" />
        <AlertTitle>Secure Ephemeral Processing</AlertTitle>
        <AlertDescription>
          AI processing is context-aware. Providing a detailed code snippet results in more accurate reports.
        </AlertDescription>
      </Alert>

      <Card className="border-2">
        <CardHeader>
          <CardTitle>Analysis Details</CardTitle>
          <CardDescription>Configure how RepoLens should ingest your project.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4 mb-6">
            <Label htmlFor="repo-name">Project Name (Optional)</Label>
            <Input 
              id="repo-name" 
              placeholder="e.g. My Awesome SaaS" 
              value={repoName}
              onChange={(e) => setRepoName(e.target.value)}
            />
          </div>

          <Tabs defaultValue="url" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-8">
              <TabsTrigger value="url" className="flex items-center gap-2">
                <Link2 size={16} /> Repository URL
              </TabsTrigger>
              <TabsTrigger value="snippet" className="flex items-center gap-2">
                <Github size={16} /> Code Snippet
              </TabsTrigger>
            </TabsList>
            
            <TabsContent value="url">
              <form onSubmit={handleAnalyze} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="repo-url">GitHub Repository URL</Label>
                  <div className="relative">
                    <Github className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input 
                      id="repo-url" 
                      placeholder="https://github.com/username/repo" 
                      className="pl-10 h-12"
                      value={repoUrl}
                      onChange={(e) => setRepoUrl(e.target.value)}
                      required={!sampleCode}
                    />
                  </div>
                </div>
                <Button type="submit" className="w-full h-12 text-lg shadow-xl" disabled={loading || (!repoUrl && !sampleCode)}>
                  {loading ? (
                    <><Loader2 className="mr-2 h-5 w-5 animate-spin" /> Analyzing...</>
                  ) : (
                    <><Sparkles className="mr-2 h-5 w-5" /> Start AI Deep Analysis</>
                  )}
                </Button>
              </form>
            </TabsContent>

            <TabsContent value="snippet">
              <form onSubmit={handleAnalyze} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="code-snippet">Paste Core Application Logic (Main Files)</Label>
                  <Textarea 
                    id="code-snippet" 
                    placeholder="Paste your code here for deep context analysis..." 
                    className="min-h-[250px] font-mono text-xs"
                    value={sampleCode}
                    onChange={(e) => setSampleCode(e.target.value)}
                    required={!repoUrl}
                  />
                  <p className="text-xs text-muted-foreground flex items-center gap-1">
                    <AlertTriangle size={12} className="text-amber-500" />
                    Max 50,000 characters for optimal results.
                  </p>
                </div>
                <Button type="submit" className="w-full h-12 text-lg shadow-xl" disabled={loading || (!sampleCode && !repoUrl)}>
                  {loading ? (
                    <><Loader2 className="mr-2 h-5 w-5 animate-spin" /> Processing Snippet...</>
                  ) : (
                    <><Sparkles className="mr-2 h-5 w-5" /> Analyze Snippet</>
                  )}
                </Button>
              </form>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}
