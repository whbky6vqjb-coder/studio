
'use client';

import Link from "next/link"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Code2, CreditCard, Clock, CheckCircle2, PlusCircle, ArrowRight, Loader2, AlertCircle } from "lucide-react"
import { useUser, useFirestore, useCollection, useMemoFirebase } from "@/firebase"
import { collection, query, orderBy, limit, doc, getDoc, setDoc } from "firebase/firestore"
import { useEffect, useState } from "react"

export default function DashboardPage() {
  const { user, isUserLoading } = useUser()
  const db = useFirestore()
  const router = useRouter()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (mounted && !isUserLoading && !user) {
      router.push('/login')
    }
  }, [user, isUserLoading, router, mounted])

  // Enregistrement automatique de l'IP pour le suivi
  useEffect(() => {
    async function registerIp() {
      if (!user || !db || !mounted) return
      try {
        const res = await fetch('https://api.ipify.org?format=json')
        const { ip } = await res.json()
        const sanitizedIp = ip.replace(/\./g, '_')
        const ipRef = doc(db, 'ipUsage', sanitizedIp)
        const ipSnap = await getDoc(ipRef)
        
        // Détecter le provider
        const providerId = user.isAnonymous ? 'anonymous' : (user.providerData[0]?.providerId || 'unknown')

        if (!ipSnap.exists()) {
          await setDoc(ipRef, {
            ip: sanitizedIp,
            firstUid: user.uid,
            provider: providerId,
            createdAt: new Date().toISOString()
          })
        }
      } catch (e) {
        // Silencieux pour l'utilisateur
      }
    }
    if (user && db && mounted) registerIp()
  }, [user, db, mounted])

  const reposQuery = useMemoFirebase(() => {
    if (!db || !user) return null
    return query(
      collection(db, 'users', user.uid, 'repositories'),
      orderBy('submittedAt', 'desc'),
      limit(5)
    )
  }, [db, user])

  const { data: repositories, isLoading: isReposLoading } = useCollection(reposQuery)
  
  const availableCredits = 10;
  const totalCredits = 20;

  const formatDate = (dateString: string) => {
    if (!mounted) return ""
    try {
      return new Date(dateString).toLocaleDateString()
    } catch (e) {
      return "Date inconnue"
    }
  }

  if (!mounted || isUserLoading) {
    return (
      <div className="flex h-[80vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    )
  }

  if (!user) return null

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-headline font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground">Bon retour parmi nous, {user.displayName || user.email?.split('@')[0] || 'Développeur'}.</p>
        </div>
        <Button asChild className="shadow-lg">
          <Link href="/new-analysis">
            <PlusCircle className="mr-2 h-4 w-4" /> Nouvelle Analyse
          </Link>
        </Button>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Analyses Récentes</CardTitle>
              <CardDescription>Vos derniers rapports d&apos;audit de code.</CardDescription>
            </div>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/history">Voir tout</Link>
            </Button>
          </CardHeader>
          <CardContent>
            {isReposLoading ? (
              <div className="space-y-4">
                {[1, 2, 3].map(i => (
                  <div key={i} className="h-20 w-full bg-muted animate-pulse rounded-xl" />
                ))}
              </div>
            ) : repositories && repositories.length > 0 ? (
              <div className="space-y-4">
                {repositories.map((repo) => (
                  <Link key={repo.id} href={`/analysis/${repo.id}`}>
                    <div className="flex items-center justify-between p-4 rounded-xl border bg-white/50 hover:bg-white hover:shadow-md transition-all group cursor-pointer">
                      <div className="flex items-center gap-4">
                        <div className="p-2 bg-primary/5 rounded-lg text-primary">
                          <Code2 size={20} />
                        </div>
                        <div>
                          <p className="font-bold text-sm lg:text-base">{repo.name}</p>
                          <div className="flex items-center gap-2 text-xs text-muted-foreground mt-1">
                            <Clock size={12} />
                            <span>{formatDate(repo.submittedAt)}</span>
                            <span className="h-1 w-1 bg-muted-foreground rounded-full" />
                            <span className="capitalize">{repo.status.toLowerCase()}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        {repo.status === "COMPLETED" ? (
                          <div className="text-right hidden sm:block">
                            <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Prêt</p>
                            <CheckCircle2 size={18} className="text-emerald-500 ml-auto" />
                          </div>
                        ) : repo.status === "FAILED" ? (
                          <div className="flex items-center gap-2 text-destructive">
                             <AlertCircle size={18} />
                             <span className="text-xs font-medium">Échec</span>
                          </div>
                        ) : (
                          <div className="flex items-center gap-2 text-muted-foreground">
                            <div className="h-2 w-2 bg-primary rounded-full animate-ping" />
                            <span className="text-xs font-medium">Analyse...</span>
                          </div>
                        )}
                        <ArrowRight size={18} className="text-muted-foreground group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="text-center py-12 border-2 border-dashed rounded-xl space-y-4">
                <Code2 size={48} className="mx-auto text-muted-foreground opacity-20" />
                <p className="text-muted-foreground font-medium">Aucune analyse pour le moment.</p>
                <Button variant="outline" asChild>
                  <Link href="/new-analysis">Lancer votre premier audit</Link>
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CreditCard className="h-5 w-5" /> Crédits
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between text-sm mb-1">
                <span className="text-muted-foreground">Disponibles</span>
                <span className="font-bold">{availableCredits} / {totalCredits}</span>
              </div>
              <Progress value={(availableCredits / totalCredits) * 100} className="h-3" />
              <Button variant="outline" className="w-full mt-2 bg-white hover:bg-primary hover:text-primary-foreground transition-all" asChild>
                <Link href="/billing">Acheter des crédits</Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-primary text-primary-foreground overflow-hidden relative border-none shadow-xl">
            <CardHeader>
              <CardTitle>Fonctions Pro</CardTitle>
              <CardDescription className="text-primary-foreground/70">Débloquez les audits de sécurité complets.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 size={16} />
                <span>Repos Privés Illimités</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 size={16} />
                <span>Analyse de Sécurité Avancée</span>
              </div>
              <Button className="w-full mt-4 bg-white text-primary hover:bg-white/90" asChild>
                <Link href="/billing">Passer Pro</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
