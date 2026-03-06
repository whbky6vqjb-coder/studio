
'use client';

import { useState, useEffect } from "react"
import { useUser, useFirestore, useCollection, useMemoFirebase } from "@/firebase"
import { collection, query, limit } from "firebase/firestore"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Loader2, ShieldCheck, Globe, Search } from "lucide-react"
import { Input } from "@/components/ui/input"

export default function AdminIpsPage() {
  const { user, isUserLoading } = useUser()
  const db = useFirestore()
  const [mounted, setMounted] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")

  useEffect(() => {
    setMounted(true)
  }, [])

  const ipsQuery = useMemoFirebase(() => {
    if (!db || !user) return null
    // Requête simple sans orderBy pour éviter tout délai d'indexation initial
    return query(collection(db, 'ipUsage'), limit(100))
  }, [db, user])

  const { data: ips, isLoading } = useCollection(ipsQuery)

  const filteredIps = ips?.filter(item => 
    item.ip.toLowerCase().includes(searchTerm.toLowerCase()) || 
    item.firstUid.toLowerCase().includes(searchTerm.toLowerCase())
  )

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
            placeholder="Rechercher une IP ou un UID..." 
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
                    <TableHead>Premier Utilisateur (UID)</TableHead>
                    <TableHead>Date d&apos;enregistrement</TableHead>
                    <TableHead>Statut du quota</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredIps.map((ipEntry) => (
                    <TableRow key={ipEntry.id} className="hover:bg-muted/30">
                      <TableCell className="font-mono text-sm font-semibold">
                        {ipEntry.ip.replace(/_/g, '.')}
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
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          ) : (
            <div className="text-center py-20 border-2 border-dashed rounded-xl space-y-3">
              <Globe className="h-12 w-12 mx-auto text-muted-foreground opacity-20" />
              <p className="text-muted-foreground font-medium">Aucune donnée d&apos;IP trouvée pour le moment.</p>
              <p className="text-xs text-muted-foreground">L&apos;IP est enregistrée dès qu&apos;un utilisateur accède au Dashboard.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
