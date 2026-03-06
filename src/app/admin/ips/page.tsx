'use client';

import { useState, useEffect } from "react"
import { useUser, useFirestore, useCollection, useMemoFirebase } from "@/firebase"
import { collection, query, limit, doc } from "firebase/firestore"
import { deleteDocumentNonBlocking } from "@/firebase/non-blocking-updates"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Loader2, ShieldCheck, Globe, Search, Mail, Github, LogIn, Trash2 } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { useToast } from "@/hooks/use-toast"

export default function AdminIpsPage() {
  const { user, isUserLoading } = useUser()
  const db = useFirestore()
  const { toast } = useToast()
  const [mounted, setMounted] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")

  useEffect(() => {
    setMounted(true)
  }, [])

  const ipsQuery = useMemoFirebase(() => {
    if (!db || !user) return null
    return query(collection(db, 'ipUsage'), limit(100))
  }, [db, user])

  const { data: ips, isLoading } = useCollection(ipsQuery)

  const filteredIps = ips?.filter(item => 
    item.ip.toLowerCase().includes(searchTerm.toLowerCase()) || 
    item.firstUid.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (item.provider || "").toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handleDeleteIp = (ipId: string) => {
    if (!db) return
    const ipDisplay = ipId.replace(/_/g, '.')
    
    if (confirm(`Voulez-vous vraiment supprimer l'enregistrement pour l'IP ${ipDisplay} ? Cela réinitialisera son quota gratuit.`)) {
      const ipRef = doc(db, 'ipUsage', ipId)
      
      // Appel direct à Firestore pour garantir l'exécution
      deleteDocumentNonBlocking(ipRef)
      
      toast({
        title: "Demande de suppression envoyée",
        description: `L'enregistrement pour ${ipDisplay} est en cours de retrait.`
      })
    }
  }

  const getProviderIcon = (provider: string) => {
    switch (provider) {
      case 'google.com':
        return <span className="text-blue-500 font-bold">G</span>
      case 'github.com':
        return <Github className="h-3 w-3" />
      case 'password':
        return <Mail className="h-3 w-3" />
      case 'anonymous':
        return <LogIn className="h-3 w-3 opacity-50" />
      default:
        return <LogIn className="h-3 w-3" />
    }
  }

  const getProviderLabel = (provider: string) => {
    switch (provider) {
      case 'google.com': return 'Google'
      case 'github.com': return 'GitHub'
      case 'password': return 'Email'
      case 'anonymous': return 'Invité'
      default: return provider || 'Inconnu'
    }
  }

  if (!mounted || isUserLoading) {
    return (
      <div className="flex h-[80vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    )
  }

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-headline font-bold">Gestion des IP</h1>
          <p className="text-muted-foreground">Registre global des adresses IP ayant utilisé l&apos;offre gratuite.</p>
        </div>
        <div className="relative w-full md:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Rechercher IP, UID ou Méthode..." 
            className="pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <Card className="border-2">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Globe className="h-5 w-5" /> Utilisateurs Gratuits Enregistrés
          </CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="flex justify-center py-12">
              <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
            </div>
          ) : filteredIps && filteredIps.length > 0 ? (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="bg-muted/50">
                    <TableHead>Adresse IP</TableHead>
                    <TableHead>Méthode</TableHead>
                    <TableHead>UID</TableHead>
                    <TableHead>Date d&apos;enregistrement</TableHead>
                    <TableHead>Statut</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredIps.map((ipEntry) => (
                    <TableRow key={ipEntry.id} className="hover:bg-muted/30">
                      <TableCell className="font-mono text-sm font-semibold">
                        {ipEntry.ip.replace(/_/g, '.')}
                      </TableCell>
                      <TableCell>
                        <Badge variant="secondary" className="gap-1.5 font-medium">
                          {getProviderIcon(ipEntry.provider)}
                          {getProviderLabel(ipEntry.provider)}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-xs text-muted-foreground font-mono">
                        {ipEntry.firstUid}
                      </TableCell>
                      <TableCell className="text-sm">
                        {ipEntry.createdAt ? new Date(ipEntry.createdAt).toLocaleString('fr-FR') : "N/A"}
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className="bg-emerald-50 text-emerald-700 border-emerald-200">
                          <ShieldCheck className="mr-1 h-3 w-3" /> Quota Consommé
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="text-destructive hover:text-destructive hover:bg-destructive/10"
                          onClick={() => handleDeleteIp(ipEntry.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          ) : (
            <div className="text-center py-20 border-2 border-dashed rounded-xl space-y-3">
              <Globe className="h-12 w-12 mx-auto text-muted-foreground opacity-20" />
              <p className="text-muted-foreground font-medium">Aucune donnée d&apos;IP trouvée pour le moment.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}