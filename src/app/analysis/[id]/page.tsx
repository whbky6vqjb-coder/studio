'use client';

import { useState, useEffect } from "react"
import { useParams, useRouter } from "next/navigation"
import { useUser, useFirestore, useCollection, useDoc, useMemoFirebase } from "@/firebase"
import { collection, doc } from "firebase/firestore"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { 
  ShieldAlert, 
  CheckCircle2, 
  FileText, 
  Layers, 
  ArrowLeft,
  Download,
  Share2,
  Loader2,
  Sparkles,
  Zap
} from "lucide-react"
import { ScoreMetric } from "@/components/ScoreMetric"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function AnalysisDetailPage() {
  const { id } = useParams()
  const { user } = useUser()
  const db = useFirestore()
  const [mounted, setMounted] = useState(false)
  const [activeTab, setActiveTab] = useState("summary")

  useEffect(() => {
    setMounted(true)
  }, [])

  const repoDocRef = useMemoFirebase(() => {
    if (!db || !user || !id) return null
    return doc(db, 'users', user.uid, 'repositories', id as string)
  }, [db, user, id])

  const reportsCollectionRef = useMemoFirebase(() => {
    if (!db || !user || !id) return null
    return collection(db, 'users', user.uid, 'repositories', id as string, 'analysisReports')
  }, [db, user, id])

  const { data: repository, isLoading: isRepoLoading } = useDoc(repoDocRef)
  const { data: reports, isLoading: isReportsLoading } = useCollection(reportsCollectionRef)

  const report = reports && reports.length > 0 ? reports[0] : null

  const formatCompletedDate = (dateString: string) => {
    if (!mounted) return ""
    return new Date(dateString).toLocaleDateString('fr-FR')
  }

  if (isRepoLoading || isReportsLoading || !mounted) {
    return (
      <div className="flex h-[80vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    )
  }

  if (!repository) {
    return (
      <div className="text-center py-24 space-y-4">
        <h2 className="text-2xl font-bold">Analyse introuvable</h2>
        <Button asChild><Link href="/dashboard">Retour au Tableau de Bord</Link></Button>
      </div>
    )
  }

  if (repository.status !== 'COMPLETED' || !report) {
    return (
      <div className="flex flex-col items-center justify-center h-[80vh] space-y-6 text-center">
        <div className="relative">
          <div className="h-24 w-24 rounded-full border-4 border-primary border-t-transparent animate-spin" />
          <div className="absolute inset-0 flex items-center justify-center">
            <Sparkles className="h-8 w-8 text-primary" />
          </div>
        </div>
        <div className="space-y-2">
          <h2 className="text-2xl font-bold">L&apos;IA analyse votre code...</h2>
          <p className="text-muted-foreground max-w-sm">Nous cartographions les patterns architecturaux et identifions les risques de sécurité. Cela prend généralement 30-60 secondes.</p>
        </div>
        <Button variant="outline" asChild><Link href="/dashboard">Revenir plus tard</Link></Button>
      </div>
    )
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
              <h1 className="text-3xl font-headline font-bold">{repository.name}</h1>
              <Badge variant="secondary">Analyse Terminée</Badge>
            </div>
            <p className="text-muted-foreground text-sm">Complétée le {formatCompletedDate(report.generatedAt)}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="bg-white"><Download className="mr-2 h-4 w-4" /> Rapport PDF</Button>
          <Button variant="outline" size="sm" className="bg-white"><Share2 className="mr-2 h-4 w-4" /> Partager</Button>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <ScoreMetric label="Maintenabilité" score={report.maintainabilityScore} />
        <ScoreMetric label="Sécurité" score={report.securityScore} />
        <ScoreMetric label="Évolutivité" score={report.scalabilityScore} />
        <ScoreMetric label="Prêt Prod" score={report.productionReadinessScore} />
      </div>

      <Tabs defaultValue="summary" className="w-full" onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-4 lg:w-[600px] mb-8">
          <TabsTrigger value="summary">Résumé</TabsTrigger>
          <TabsTrigger value="architecture">Architecture</TabsTrigger>
          <TabsTrigger value="security">Sécurité</TabsTrigger>
          <TabsTrigger value="recommendations">Conseils</TabsTrigger>
        </TabsList>

        <TabsContent value="summary" className="space-y-6">
          <div className="grid lg:grid-cols-3 gap-8">
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><FileText className="h-5 w-5" /> Résumé Exécutif</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="whitespace-pre-wrap leading-relaxed">
                  {report.reportSummary}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-sm uppercase tracking-widest text-muted-foreground">Stats Rapides</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center py-2 border-b">
                  <span className="text-sm font-medium">Statut</span>
                  <span className="font-bold text-emerald-500 uppercase text-xs">Vérifié</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b">
                  <span className="text-sm font-medium">Score Global</span>
                  <span className="font-bold">{report.overallScore}%</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="text-sm font-medium">Crédits Utilisés</span>
                  <span className="font-bold">{report.costCredits}</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="security">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-destructive">
                <ShieldAlert className="h-5 w-5" /> Audit des Vulnérabilités
              </CardTitle>
              <CardDescription>Risques identifiés par l&apos;IA via l&apos;analyse contextuelle du code.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="whitespace-pre-wrap text-sm leading-relaxed p-4 bg-muted/30 rounded-xl border">
                {report.securityVulnerabilities}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="architecture">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Layers className="h-5 w-5" /> Analyse des Patterns</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="whitespace-pre-wrap text-sm leading-relaxed">
                {report.architecturalPatterns}
              </div>
              <div className="p-6 bg-primary/5 rounded-2xl border border-primary/10">
                <h4 className="text-primary font-bold mb-2 flex items-center gap-2"><Zap className="h-4 w-4" /> Insight Performance IA</h4>
                <div className="whitespace-pre-wrap text-sm italic">
                  {report.performanceBottlenecks}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="recommendations">
          <div className="space-y-6">
            <h3 className="text-xl font-bold px-1">Améliorations Actionnables</h3>
            <div className="grid gap-4">
              {report.actionableRecommendations?.map((rec: string, i: number) => (
                <Card key={i} className="hover:shadow-md transition-shadow border-l-4 border-l-primary">
                  <CardHeader className="py-4">
                    <div className="flex items-center gap-3">
                      <div className="bg-primary/10 p-2 rounded-lg">
                        <CheckCircle2 className="h-5 w-5 text-primary" />
                      </div>
                      <CardTitle className="text-base font-medium">{rec}</CardTitle>
                    </div>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
