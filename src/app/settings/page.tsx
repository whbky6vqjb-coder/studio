
'use client';

import { useUser } from "@/firebase"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Separator } from "@/components/ui/separator"
import { User, Shield, Bell, Github } from "lucide-react"

export default function SettingsPage() {
  const { user } = useUser()

  return (
    <div className="max-w-4xl space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div>
        <h1 className="text-3xl font-headline font-bold">Settings</h1>
        <p className="text-muted-foreground">Manage your account and notification preferences.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="space-y-1">
          <Button variant="ghost" className="w-full justify-start gap-2 bg-muted/50"><User size={16} /> Profile</Button>
          <Button variant="ghost" className="w-full justify-start gap-2"><Shield size={16} /> Security</Button>
          <Button variant="ghost" className="w-full justify-start gap-2"><Bell size={16} /> Notifications</Button>
        </div>

        <div className="md:col-span-3 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Public Profile</CardTitle>
              <CardDescription>This information will be shown in your reports.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center gap-4">
                <Avatar className="h-16 w-16 border-2">
                  <AvatarImage src={user?.photoURL || ""} />
                  <AvatarFallback>{user?.email?.substring(0, 2).toUpperCase() || 'RL'}</AvatarFallback>
                </Avatar>
                <Button variant="outline" size="sm">Change Avatar</Button>
              </div>
              <Separator />
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Display Name</Label>
                  <Input defaultValue={user?.displayName || "Developer"} />
                </div>
                <div className="space-y-2">
                  <Label>Email Address</Label>
                  <Input disabled value={user?.email || ""} />
                </div>
              </div>
            </CardContent>
            <CardFooter className="justify-end bg-muted/10">
              <Button>Save Changes</Button>
            </CardFooter>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Integrations</CardTitle>
              <CardDescription>Connect external services to RepoLens.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex justify-between items-center p-4 rounded-xl border bg-white/50">
                <div className="flex items-center gap-3">
                  <Github size={20} />
                  <div>
                    <p className="font-bold text-sm">GitHub</p>
                    <p className="text-xs text-muted-foreground">Required for private repository access.</p>
                  </div>
                </div>
                <Button variant="outline" size="sm">Connect</Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
