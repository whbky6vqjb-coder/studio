import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ShieldCheck, Zap, BarChart3, ArrowRight, Github } from "lucide-react"
import { PlaceHolderImages } from "@/lib/placeholder-images"
import { Logo } from "@/components/Logo"

export default function LandingPage() {
  const heroImage = PlaceHolderImages.find(img => img.id === "hero-bg")

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-md sticky top-0 z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-primary text-primary-foreground p-1.5 rounded-lg">
              <Logo size={24} />
            </div>
            <span className="font-headline font-bold text-xl tracking-tight">Repo-lens.com</span>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <Link href="#features" className="text-sm font-medium hover:text-primary transition-colors">Fonctionnalités</Link>
            <Link href="#pricing" className="text-sm font-medium hover:text-primary transition-colors">Tarifs</Link>
            <Link href="/dashboard" className="text-sm font-medium hover:text-primary transition-colors">Démo</Link>
          </nav>
          <div className="flex items-center gap-4">
            <Link href="/login" className="text-sm font-medium hidden sm:block">Connexion</Link>
            <Button asChild>
              <Link href="/dashboard">Démarrer <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-20 lg:py-32 overflow-hidden bg-gradient-to-b from-white to-background">
          <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 animate-in fade-in slide-in-from-left duration-1000">
              <h1 className="text-5xl lg:text-7xl font-headline font-extrabold tracking-tight leading-tight">
                Comprenez tout codebase en <span className="text-primary italic">secondes</span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-lg leading-relaxed">
                Repo-lens.com utilise l'IA avancée pour auditer les repositories pour la performance, la sécurité et la maintenabilité. Obtenez des insights architecturaux professionnels.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="px-8" asChild>
                  <Link href="/dashboard">Analyser votre premier repo</Link>
                </Button>
                <Button size="lg" variant="outline" className="px-8 border-primary/20 hover:bg-primary/5">
                  <Github className="mr-2 h-5 w-5" /> Voir sur GitHub
                </Button>
              </div>
            </div>
            <div className="relative animate-in fade-in zoom-in duration-1000">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border-8 border-white/50">
                <Image 
                  src={heroImage?.imageUrl || "https://picsum.photos/seed/code-viz-77/800/600"} 
                  alt="Analyse de Code IA" 
                  width={800} 
                  height={600}
                  className="object-cover"
                  priority
                  data-ai-hint={heroImage?.imageHint || "code architecture"}
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-xl border">
                <div className="flex items-center gap-3">
                  <ShieldCheck className="text-emerald-500 h-6 w-6" />
                  <div>
                    <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Posture de Sécurité</p>
                    <p className="text-xl font-bold">94% Sécurisé</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-24 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto mb-20">
              <h2 className="text-3xl lg:text-5xl font-headline font-bold mb-6">Conçu pour les équipes d'ingénierie sophistiquées</h2>
              <p className="text-lg opacity-80">Nous combinons l'analyse statique avec l'IA générative pour fournir une vue multi-couches de la santé de votre repository.</p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  title: "Ingestion Sécurisée",
                  desc: "Connectez votre GitHub ou uploadez des fichiers ZIP. Traitement dans des environnements isolés pour une confidentialité totale.",
                  icon: Github
                },
                {
                  title: "Chunking Intelligent",
                  desc: "Notre moteur partitionne intelligemment le code pour maintenir le contexte tout en extrayant les patterns architecturaux.",
                  icon: Zap
                },
                {
                  title: "Reporting Complet",
                  desc: "Résumés exécutifs, métriques de qualité de code et identification des goulots d'étranglement de performance.",
                  icon: BarChart3
                }
              ].map((feat, idx) => (
                <div key={idx} className="bg-white/10 p-8 rounded-2xl border border-white/10 hover:bg-white/15 transition-all">
                  <div className="mb-6 bg-white/20 w-12 h-12 flex items-center justify-center rounded-lg">
                    <feat.icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-xl font-bold mb-4">{feat.title}</h3>
                  <p className="opacity-70 leading-relaxed">{feat.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-white border-t py-12">
        <div className="container mx-auto px-4 text-center">
          <p className="text-muted-foreground text-sm">© 2024 Repo-lens.com. Conçu pour les investisseurs techniques et les développeurs.</p>
        </div>
      </footer>
    </div>
  )
}
