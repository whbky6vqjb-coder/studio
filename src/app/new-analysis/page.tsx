
"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Github, Upload, Link2, Info, Loader2, Sparkles } from "lucide-react"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"

export default function NewAnalysisPage() {
  const [loading, setLoading] = useState(false)
  const [url, setUrl] = useState("")
  const router = useRouter()

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    // Simulate API delay
    setTimeout(() => {
      router.push("/dashboard")
    }, 2000)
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
          Files are processed in a sandboxed environment and deleted immediately after analysis. We never store your code permanently.
        </AlertDescription>
      </Alert>

      <Card className="border-2">
        <CardHeader>
          <CardTitle>Ingestion Method</CardTitle>
          <CardDescription>Choose how you want to provide your codebase.</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="url" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-8">
              <TabsTrigger value="url" className="flex items-center gap-2">
                <Link2 size={16} /> Repository URL
              </TabsTrigger>
              <TabsTrigger value="upload" className="flex items-center gap-2">
                <Upload size={16} /> Upload ZIP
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
                      value={url}
                      onChange={(e) => setUrl(e.target.value)}
                      required
                    />
                  </div>
                  <p className="text-xs text-muted-foreground">Public repositories only for free tier. Connect GitHub for private repos.</p>
                </div>

                <div className="pt-4">
                  <Button type="submit" className="w-full h-12 text-lg shadow-xl" disabled={loading || !url}>
                    {loading ? (
                      <>
                        <Loader2 className="mr-2 h-5 w-5 animate-spin" /> Starting Analysis...
                      </>
                    ) : (
                      <>
                        <Sparkles className="mr-2 h-5 w-5" /> Start AI Deep Analysis
                      </>
                    )}
                  </Button>
                </div>
              </form>
            </TabsContent>

            <TabsContent value="upload">
              <div className="border-2 border-dashed rounded-xl p-12 text-center space-y-4 hover:border-primary/50 transition-colors cursor-pointer bg-muted/30">
                <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto">
                  <Upload className="h-8 w-8 text-primary" />
                </div>
                <div>
                  <p className="font-bold text-lg">Drop your repository ZIP here</p>
                  <p className="text-sm text-muted-foreground">Maximum file size: 50MB</p>
                </div>
                <Button variant="outline">Select Files</Button>
              </div>
              <div className="mt-8 flex justify-end">
                <Button className="h-12 px-8" disabled>Process Upload</Button>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      <div className="grid sm:grid-cols-2 gap-4">
        <div className="p-4 rounded-xl border bg-white/50 space-y-2">
          <p className="font-bold text-sm">Advanced Static Analysis</p>
          <p className="text-xs text-muted-foreground">We run security linters and pattern matching before AI processing.</p>
        </div>
        <div className="p-4 rounded-xl border bg-white/50 space-y-2">
          <p className="font-bold text-sm">Contextual LLM Feeding</p>
          <p className="text-xs text-muted-foreground">Your project structure is mapped to provide high-level architectural insights.</p>
        </div>
      </div>
    </div>
  )
}
