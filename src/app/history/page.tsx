'use client';

import { useUser, useFirestore, useCollection, useMemoFirebase } from "@/firebase"
import { collection, query, orderBy, doc } from "firebase/firestore"
import { deleteDocumentNonBlocking } from "@/firebase/non-blocking-updates"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Code2, Clock, ArrowRight, Loader2, Calendar, Trash2 } from "lucide-react"
import Link from "next/link"
import { useState, useEffect } from "react"
import { useToast } from "@/hooks/use-toast"

export default function HistoryPage() {
  const { user } = useUser()
  const db = useFirestore()
  const { toast } = useToast()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const historyQuery = useMemoFirebase(() => {
    if (!db || !user) return null
    return query(
      collection(db, 'users', user.uid, 'repositories'),
      orderBy('submittedAt', 'desc')
    )
  }, [db, user])

  const { data: repositories, isLoading } = useCollection(historyQuery)

  const formatDate = (dateString: string) => {
    if (!mounted) return ""
    return new Date(dateString).toLocaleDateString('fr-FR')
  }

  const formatTime = (dateString: string) => {
    if (!mounted) return ""
    return new Date(dateString).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })
  }

  const handleDelete = (e: React.MouseEvent, repoId: string) => {
    e.preventDefault()
    e.stopPropagation()
    if (!user || !db) return
    
    if (confirm("Êtes-vous sûr de vouloir supprimer cette analyse de l'historique ?")) {
      const repoRef = doc(db, 'users', user.uid, 'repositories', repoId)
      deleteDocumentNonBlocking(repoRef)
      toast({
        title: "Analyse supprimée",
        description: "L'analyse a été retirée de votre historique."
      })
    }
  }

  if (!mounted) {
    return (
      <div className="flex h-[80vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    )
  }

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-headline font-bold">Historique des Analyses</h1>
          <p className="text-muted-foreground">Consultez l&apos;historique de vos audits de dépôts.</p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Journal d&apos;Audit</CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="flex justify-center py-12">
              <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
            </div>
          ) : repositories && repositories.length > 0 ? (
            <div className="divide-y">
              {repositories.map((repo) => (
                <div key={repo.id} className="relative group">
                  <Link href={`/analysis/${repo.id}`}>
                    <div className="flex items-center justify-between py-4 hover:bg-muted/30 px-2 rounded-lg transition-colors cursor-pointer pr-16">
                      <div className="flex items-center gap-4">
                        <div className="bg-primary/10 p-2 rounded-lg text-primary">
                          <Code2 size={20} />
                        </div>
                        <div>
                          <h3 className="font-bold">{repo.name}</h3>
                          <div className="flex items-center gap-3 text-xs text-muted-foreground mt-1">
                            <span className="flex items-center gap-1"><Calendar size={12} /> {formatDate(repo.submittedAt)}</span>
                            <span className="flex items-center gap-1"><Clock size={12} /> {formatTime(repo.submittedAt)}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-6">
                        <div className="text-right hidden sm:block">
                          <span className={`text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded-full ${
                            repo.status === 'COMPLETED' ? 'bg-emerald-100 text-emerald-700' : 
                            repo.status === 'FAILED' ? 'bg-destructive/10 text-destructive' : 'bg-amber-100 text-amber-700'
                          }`}>
                            {repo.status === 'COMPLETED' ? 'Terminé' : repo.status === 'FAILED' ? 'Échec' : 'En cours'}
                          </span>
                        </div>
                        <ArrowRight size={18} className="text-muted-foreground group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </Link>
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="absolute right-4 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity text-destructive hover:text-destructive hover:bg-destructive/10"
                    onClick={(e) => handleDelete(e, repo.id)}
                  >
                    <Trash2 size={18} />
                  </Button>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground">Aucun dépôt analysé pour le moment.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}