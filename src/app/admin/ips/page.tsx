
'use client';

import { useState, useEffect } from "react"
import { useUser, useFirestore, useCollection, useMemoFirebase } from "@/firebase"
import { collection, query, orderBy } from "firebase/firestore"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Loader2, ShieldCheck, Globe } from "lucide-react"

export default function AdminIpsPage() {
  const { user, isUserLoading } = useUser()
  const db = useFirestore()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const ipsQuery = useMemoFirebase(() => {
    if (!db || !user) return null
    return query(collection(db, 'ipUsage'), orderBy('createdAt', 'desc'))
  }, [db, user])

  const { data: ips, isLoading } = useCollection(ipsQuery)

  if (!mounted || isUserLoading) {
    return (
      <div className="flex h-[80vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    )
  }

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div>
        <h1 className="text-3xl font-headline font-bold">Gestion des IP</h1>
        <p className="text-muted-foreground">Liste des adresses IP ayant utilisé l'offre gratuite.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Globe className="h-5 w-5" /> Registre d'utilisation
          </CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="flex justify-center py-12">
              <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
            </div>
          ) : ips && ips.length > 0 ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Adresse IP (Sanitizée)</TableHead>
                  <TableHead>Premier Utilisateur (UID)</TableHead>
                  <TableHead>Date d'enregistrement</TableHead>
                  <TableHead>Statut</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {ips.map((ipEntry) => (
                  <TableRow key={ipEntry.id}>
                    <TableCell className="font-mono text-sm">{ipEntry.ip.replace(/_/g, '.')}</TableCell>
                    <TableCell className="text-xs text-muted-foreground">{ipEntry.firstUid}</TableCell>
                    <TableCell className="text-sm">
                      {new Date(ipEntry.createdAt).toLocaleString('fr-FR')}
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className="bg-emerald-50 text-emerald-700 border-emerald-200">
                        <ShieldCheck className="mr-1 h-3 w-3" /> Bloqué (Gratuit)
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <div className="text-center py-12 border-2 border-dashed rounded-xl">
              <p className="text-muted-foreground">Aucune IP enregistrée pour le moment.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
