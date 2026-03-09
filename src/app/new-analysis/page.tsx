
'use client';

import { useState, useEffect, useRef } from "react"
import { useRouter } from "next/navigation"
import { useUser, useFirestore } from "@/firebase"
import { doc, getDoc, setDoc } from "firebase/firestore"
import { setDocumentNonBlocking } from "@/firebase/non-blocking-updates"
import { generateAiCodeAnalysisReport } from "@/ai/flows/ai-code-analysis-report"
import { generateActionableRecommendations } from "@/ai/flows/ai-actionable-recommendations"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Github, FolderOpen, Loader2, Sparkles, ShieldAlert, ShieldCheck, Lock, Globe, AlertCircle } from "lucide-react"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { useToast } from "@/hooks/use-toast"
import Link from "next/link"

export default function NewAnalysisPage() {
  const { user } = useUser()
  const db = useFirestore()
  const router = useRouter()
  const { toast } = useToast()
  
  const [loading, setLoading] = useState(false)
  const [ipLoading, setIpLoading] = useState(true)
  const [ipFlagged, setIpFlagged] = useState(false)
  const [repoUrl, setRepoUrl] = useState("")
  const [repoName, setRepoName] = useState("")
  const [folderFiles, setFolderFiles] = useState<{name: string, content: string}[]>([])
  
  const fileInputRef = useRef<HTMLInputElement>(null)

  // Vérifie si l'utilisateur est connecté via GitHub
  const isGitHubConnected = user?.providerData.some(p => p.providerId === 'github.com')

  useEffect(() => {
    async function checkIpStatus() {
      if (!user || !db) return
      
      try {
        const res = await fetch('https://api.ipify.org?format=json')
        const { ip } = await res.json()
        const sanitizedIp = ip.replace(/\./g, '_')

        const ipRef = doc(db, 'ipUsage', sanitizedIp)
        const ipSnap = await getDoc(ipRef)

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

  const handleFolderSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (!files) return

    const selectedFiles: {name: string, content: string}[] = []
    const MAX_FILES = 50
    const MAX_SIZE_PER_FILE = 100000 // 100KB

    let processedCount = 0
    for (let i = 0; i < Math.min(files.length, MAX_FILES); i++) {
      const file = files[i]
      if (file.name.startsWith('.') || file.size > MAX_SIZE_PER_FILE) continue
      
      const content = await file.text()
      selectedFiles.push({ name: file.webkitRelativePath || file.name, content })
      processedCount++
    }

    setFolderFiles(selectedFiles)
    if (processedCount > 0) {
      toast({
        title: "Dossier chargé",
        description: `${processedCount} fichiers prêts pour l'analyse.`
      })
    }
  }

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!user || !db || ipFlagged) return

    setLoading(true)
    const repositoryId = Math.random().toString(36).substring(7)
    
    try {
      const res = await fetch('https://api.ipify.org?format=json')
      const { ip } = await res.json()
      const sanitizedIp = ip.replace(/\./g, '_')
      const ipRef = doc(db, 'ipUsage', sanitizedIp)
      const ipSnap = await getDoc(ipRef)
      
      const providerId = user.isAnonymous ? 'anonymous' : (user.providerData[0]?.providerId || 'unknown')

      if (!ipSnap.exists()) {
        await setDoc(ipRef, {
          ip: sanitizedIp,
          firstUid: user.uid,
          provider: providerId,
          createdAt: new Date().toISOString()
        })
      }

      const repoRef = doc(db, 'users', user.uid, 'repositories', repositoryId)
      const submissionType = folderFiles.length > 0 ? 'FOLDER_UPLOAD' : 'GITHUB_URL'
      const finalRepoName = repoName || (repoUrl ? repoUrl.split('/').pop() : (folderFiles.length > 0 ? "Dossier Local" : "Projet sans nom"))

      setDocumentNonBlocking(repoRef, {
        id: repositoryId,
        userId: user.uid,
        name: finalRepoName,
        sourceUrl: repoUrl || "",
        submissionType,
        status: 'PROCESSING',
        submittedAt: new Date().toISOString(),
      }, { merge: true })

      let codebaseToAnalyze = ""
      if (folderFiles.length > 0) {
        codebaseToAnalyze = folderFiles.map(f => `FILE: ${f.name}\nCONTENT:\n${f.content}\n---`).join('\n')
      } else {
        codebaseToAnalyze = `Analyse du repo: ${repoUrl}`
      }
      
      const analysisOutput = await generateAiCodeAnalysisReport({ 
        codebaseContent: codebaseToAnalyze 
      })

      const recommendationsOutput = await generateActionableRecommendations({
        analysisReport: JSON.stringify(analysisOutput)
      })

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
        <p className="text-muted-foreground">Soumettez votre projet pour un audit architectural et de sécurité profond.</p>
      </div>

      <Alert className="bg-primary/5 border-primary/20">
        <ShieldCheck className="h-4 w-4" />
        <AlertTitle>Support GitHub Privé</AlertTitle>
        <AlertDescription>
          Pour analyser vos dépôts privés, connectez votre compte GitHub dans les <strong>Paramètres</strong>. L'analyse par dossier local est également disponible ci-dessous.
        </AlertDescription>
      </Alert>

      <Card className="border-2">
        <CardHeader>
          <CardTitle>Configuration de l'Audit</CardTitle>
          <CardDescription>Choisissez comment Repo-lens.com doit ingérer votre projet.</CardDescription>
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

          <Tabs defaultValue="public" className="w-full">
            <TabsList className="grid w-full grid-cols-3 mb-8">
              <TabsTrigger value="public" className="flex items-center gap-2">
                <Globe size={16} /> GitHub Public
              </TabsTrigger>
              <TabsTrigger value="private" className="flex items-center gap-2">
                <Lock size={16} /> GitHub Privé
              </TabsTrigger>
              <TabsTrigger value="folder" className="flex items-center gap-2">
                <FolderOpen size={16} /> Dossier Local
              </TabsTrigger>
            </TabsList>
            
            <TabsContent value="public">
              <form onSubmit={handleAnalyze} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="repo-url-public">URL du Repository Public</Label>
                  <div className="relative">
                    <Github className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input 
                      id="repo-url-public" 
                      placeholder="https://github.com/utilisateur/repo-public" 
                      className="pl-10 h-12"
                      value={repoUrl}
                      onChange={(e) => setRepoUrl(e.target.value)}
                      required={folderFiles.length === 0}
                    />
                  </div>
                </div>
                <Button type="submit" className="w-full h-12 text-lg shadow-xl" disabled={loading}>
                  {loading ? (
                    <><Loader2 className="mr-2 h-5 w-5 animate-spin" /> Analyse...</>
                  ) : (
                    <><Sparkles className="mr-2 h-5 w-5" /> Lancer l'Audit Public</>
                  )}
                </Button>
              </form>
            </TabsContent>

            <TabsContent value="private">
              {isGitHubConnected ? (
                <form onSubmit={handleAnalyze} className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="repo-url-private">URL du Repository Privé</Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input 
                        id="repo-url-private" 
                        placeholder="https://github.com/utilisateur/repo-prive" 
                        className="pl-10 h-12"
                        value={repoUrl}
                        onChange={(e) => setRepoUrl(e.target.value)}
                        required={folderFiles.length === 0}
                      />
                    </div>
                    <p className="text-xs text-muted-foreground">
                      L'accès est autorisé via votre compte GitHub connecté.
                    </p>
                  </div>
                  <Button type="submit" className="w-full h-12 text-lg shadow-xl" disabled={loading}>
                    {loading ? (
                      <><Loader2 className="mr-2 h-5 w-5 animate-spin" /> Vérification accès...</>
                    ) : (
                      <><Sparkles className="mr-2 h-5 w-5" /> Lancer l'Audit Privé</>
                    )}
                  </Button>
                </form>
              ) : (
                <div className="text-center py-10 space-y-4 border rounded-xl bg-muted/20">
                  <div className="flex justify-center">
                    <AlertCircle className="h-12 w-12 text-amber-500" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-bold text-lg">Connexion GitHub requise</h3>
                    <p className="text-muted-foreground max-w-sm mx-auto">
                      Pour analyser vos dépôts privés, vous devez impérativement connecter votre compte GitHub.
                    </p>
                  </div>
                  <Button asChild variant="outline">
                    <Link href="/settings">Aller aux paramètres de connexion</Link>
                  </Button>
                </div>
              )}
            </TabsContent>

            <TabsContent value="folder">
              <div className="space-y-6">
                <div className="space-y-2">
                  <Label>Sélectionner le dossier du projet</Label>
                  <div 
                    onClick={() => fileInputRef.current?.click()}
                    className="border-2 border-dashed rounded-xl p-12 text-center cursor-pointer hover:bg-muted/50 transition-colors"
                  >
                    <FolderOpen size={48} className="mx-auto text-muted-foreground mb-4 opacity-50" />
                    <p className="font-bold">Cliquez pour choisir un dossier</p>
                    <p className="text-sm text-muted-foreground mt-2">Nous analyserons les fichiers sources du dossier sélectionné.</p>
                  </div>
                  <input 
                    type="file" 
                    ref={fileInputRef}
                    className="hidden" 
                    onChange={handleFolderSelect}
                    {...( { webkitdirectory: "", directory: "" } as any )}
                  />
                  {folderFiles.length > 0 && (
                    <div className="bg-emerald-50 text-emerald-700 p-3 rounded-lg border border-emerald-200 text-sm flex items-center justify-between">
                      <span>{folderFiles.length} fichiers chargés</span>
                      <Button variant="ghost" size="sm" onClick={() => setFolderFiles([])} className="h-6 px-2 text-emerald-700 hover:text-emerald-800 hover:bg-emerald-100">Effacer</Button>
                    </div>
                  )}
                </div>
                <Button 
                  onClick={handleAnalyze} 
                  className="w-full h-12 text-lg shadow-xl" 
                  disabled={loading || folderFiles.length === 0}
                >
                  {loading ? (
                    <><Loader2 className="mr-2 h-5 w-5 animate-spin" /> Lecture du dossier...</>
                  ) : (
                    <><Sparkles className="mr-2 h-5 w-5" /> Analyser ce Dossier</>
                  )}
                </Button>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}
