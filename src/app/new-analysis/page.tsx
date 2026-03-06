
'use client';

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { useUser, useFirestore } from "@/firebase"
import { doc, getDoc, setDoc, serverTimestamp } from "firebase/firestore"
import { setDocumentNonBlocking } from "@/firebase/non-blocking-updates"
import { generateAiCodeAnalysisReport } from "@/ai/flows/ai-code-analysis-report"
import { generateActionableRecommendations } from "@/ai/flows/ai-actionable-recommendations"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Github, Link2, Info, Loader2, Sparkles, AlertTriangle, ShieldAlert } from "lucide-react"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { useToast } from "@/hooks/use-toast"

export default function NewAnalysisPage() {
  const { user } = useUser()
  const db = useFirestore()
  const router = useRouter()
  const { toast } = useToast()
  
  const [loading, setLoading] = useState(false)
  const [ipLoading, setIpLoading] = useState(true)
  const [ipFlagged, setIpFlagged] = useState(false)
  const [repoUrl, setRepoUrl] = useState("")
  const [sampleCode, setSampleCode] = useState("")
  const [repoName, setRepoName] = useState("")

  useEffect(() => {
    async function checkIpStatus() {
      if (!user || !db) return
      
      try {
        // 1. Get Public IP
        const res = await fetch('https://api.ipify.org?format=json')
        const { ip } = await res.json()
        const sanitizedIp = ip.replace(/\./g, '_')

        // 2. Check if IP is already used for free tier
        const ipRef = doc(db, 'ipUsage', sanitizedIp)
        const ipSnap = await getDoc(ipRef)

        // 3. Check User's payment status
        const userRef = doc(db, 'users', user.uid)
        const userSnap = await getDoc(userRef)
        const userData = userSnap.data()
        const hasPaid = userData?.hasPaid || (userData?.credits > 0)

        if (ipSnap.exists() && ipSnap.data().firstUid !== user.uid && !hasPaid) {
          setIpFlagged(true)
        }
      } catch (e) {
        console.error("IP Check Failed", e)
      } finally {
        setIpLoading(false)
      }
    }

    checkIpStatus()
  }, [user, db])

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!user || !db || ipFlagged) return

    setLoading(true)
    const repositoryId = Math.random().toString(36).substring(7)
    
    try {
      // Record IP usage immediately if it's the first time
      const res = await fetch('https://api.ipify.org?format=json')
      const { ip } = await res.json()
      const sanitizedIp = ip.replace(/\./g, '_')
      const ipRef = doc(db, 'ipUsage', sanitizedIp)
      const ipSnap = await getDoc(ipRef)
      
      if (!ipSnap.exists()) {
        await setDoc(ipRef, {
          ip: sanitizedIp,
          firstUid: user.uid,
          createdAt: new Date().toISOString()
        })
      }

      // 1. Create Repository entry
      const repoRef = doc(db, 'users', user.uid, 'repositories', repositoryId)
      const finalRepoName = repoName || (repoUrl ? repoUrl.split('/').pop() : "Projet sans nom")

      setDocumentNonBlocking(repoRef, {
        id: repositoryId,
        userId: user.uid,
        name: finalRepoName,
        sourceUrl: repoUrl || "",
        submissionType: sampleCode ? 'CODE_SNIPPET' : 'GITHUB_URL',
        status: 'PROCESSING',
        submittedAt: new Date().toISOString(),
      }, { merge: true })

      // 2. Perform AI Analysis
      const codebaseToAnalyze = sampleCode || `Analyse du repo: ${repoUrl}`
      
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
        actionableRecommendations: recommendationsOutput.recommendations.map(r => `${r.priority}: ${r.description}`)
      }, { merge: true })

      // 4. Update Repo status
      setDocumentNonBlocking(repoRef, {
        status: 'COMPLETED',
        lastAnalysisId: reportId
      }, { merge: true })

      toast({
        title: "Analyse terminée",
        description: `Audit réussi pour ${finalRepoName}.`
      })
      
      router.push(`/analysis/${repositoryId}`)
    } catch (err: any) {
      console.error("Analysis failed:", err)
      toast({
        variant: "destructive",
        title: "Erreur d'analyse",
        description: err.message || "Une erreur est survenue lors du traitement."
      })
    } finally {
      setLoading(false)
    }
  }

  if (ipLoading) {
    return (
      <div className="flex h-[80vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    )
  }

  if (ipFlagged) {
    return (
      <div className="max-w-2xl mx-auto py-20 text-center space-y-6 animate-in fade-in zoom-in duration-500">
        <div className="bg-destructive/10 p-6 rounded-full w-24 h-24 mx-auto flex items-center justify-center">
          <ShieldAlert size={48} className="text-destructive" />
        </div>
        <h1 className="text-3xl font-bold">Offre gratuite déjà utilisée</h1>
        <p className="text-muted-foreground text-lg">
          Votre adresse IP a déjà été associée à une analyse gratuite sur un autre compte. 
          Pour continuer à utiliser Repo-lens.com, veuillez passer à une offre Pro.
        </p>
        <div className="flex justify-center gap-4">
          <Button variant="outline" onClick={() => router.push('/dashboard')}>Retour au Dashboard</Button>
          <Button onClick={() => router.push('/billing')}>Découvrir les offres Pro</Button>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-3xl mx-auto py-8 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="space-y-2">
        <h1 className="text-3xl font-headline font-bold">Nouvelle Analyse</h1>
        <p className="text-muted-foreground">Soumettez votre code pour un audit architectural et de sécurité profond.</p>
      </div>

      <Alert className="bg-primary/5 border-primary/20">
        <Info className="h-4 w-4" />
        <AlertTitle>Analyse Sécurisée</AlertTitle>
        <AlertDescription>
          Les données sont traitées de manière éphémère. Les snippets de code offrent une précision maximale.
        </AlertDescription>
      </Alert>

      <Card className="border-2">
        <CardHeader>
          <CardTitle>Configuration de l&apos;Audit</CardTitle>
          <CardDescription>Choisissez comment RepoLens doit ingérer votre projet.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4 mb-6">
            <Label htmlFor="repo-name">Nom du Projet (Optionnel)</Label>
            <Input 
              id="repo-name" 
              placeholder="ex: Mon Application SaaS" 
              value={repoName}
              onChange={(e) => setRepoName(e.target.value)}
            />
          </div>

          <Tabs defaultValue="url" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-8">
              <TabsTrigger value="url" className="flex items-center gap-2">
                <Link2 size={16} /> URL GitHub
              </TabsTrigger>
              <TabsTrigger value="snippet" className="flex items-center gap-2">
                <Github size={16} /> Snippet de Code
              </TabsTrigger>
            </TabsList>
            
            <TabsContent value="url">
              <form onSubmit={handleAnalyze} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="repo-url">URL du Repository GitHub</Label>
                  <div className="relative">
                    <Github className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input 
                      id="repo-url" 
                      placeholder="https://github.com/utilisateur/repo" 
                      className="pl-10 h-12"
                      value={repoUrl}
                      onChange={(e) => setRepoUrl(e.target.value)}
                      required={!sampleCode}
                    />
                  </div>
                </div>
                <Button type="submit" className="w-full h-12 text-lg shadow-xl" disabled={loading}>
                  {loading ? (
                    <><Loader2 className="mr-2 h-5 w-5 animate-spin" /> Analyse...</>
                  ) : (
                    <><Sparkles className="mr-2 h-5 w-5" /> Lancer l&apos;Audit AI</>
                  )}
                </Button>
              </form>
            </TabsContent>

            <TabsContent value="snippet">
              <form onSubmit={handleAnalyze} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="code-snippet">Collez votre logique métier (Fichiers clés)</Label>
                  <Textarea 
                    id="code-snippet" 
                    placeholder="Collez votre code ici pour une analyse contextuelle profonde..." 
                    className="min-h-[250px] font-mono text-xs"
                    value={sampleCode}
                    onChange={(e) => setSampleCode(e.target.value)}
                    required={!repoUrl}
                  />
                  <p className="text-xs text-muted-foreground flex items-center gap-1">
                    <AlertTriangle size={12} className="text-amber-500" />
                    Max 50 000 caractères pour des résultats optimaux.
                  </p>
                </div>
                <Button type="submit" className="w-full h-12 text-lg shadow-xl" disabled={loading}>
                  {loading ? (
                    <><Loader2 className="mr-2 h-5 w-5 animate-spin" /> Traitement...</>
                  ) : (
                    <><Sparkles className="mr-2 h-5 w-5" /> Analyser le Snippet</>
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
