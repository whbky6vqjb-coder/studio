
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Zap, BarChart3, ArrowRight, ShieldCheck } from "lucide-react"
import { PlaceHolderImages } from "@/lib/placeholder-images"
import { Logo } from "@/components/Logo"

export default function LandingPage() {
  const heroImage = PlaceHolderImages.find(img => img.id === "hero-bg")

  return (
    <div className="min-h-screen flex flex-col font-body">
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
            <Link href="/dashboard" className="text-sm font-medium hover:text-primary transition-colors">Tableau de Bord</Link>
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
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/5 border border-primary/10 text-primary text-xs font-bold uppercase tracking-wider">
                <ShieldCheck size={14} /> Audit de Code IA 2.0
              </div>
              <h1 className="text-5xl lg:text-7xl font-headline font-extrabold tracking-tight leading-tight">
                L'audit de code <br/><span className="text-primary italic">réinventé</span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-lg leading-relaxed">
                Repo-lens.com analyse vos dépôts en profondeur pour garantir la sécurité et la qualité de votre architecture logicielle.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="px-8 h-14 text-lg shadow-lg" asChild>
                  <Link href="/dashboard">Analyser un dépôt</Link>
                </Button>
                <Button size="lg" variant="outline" className="px-8 h-14 border-primary/20 hover:bg-primary/5" asChild>
                  <Link href="/login">
                    <ShieldCheck className="mr-2 h-5 w-5" /> Essayer Gratuitement
                  </Link>
                </Button>
              </div>
            </div>
            <div className="relative animate-in fade-in zoom-in duration-1000">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl bg-white p-4 border border-muted/20">
                <Image 
                  src={heroImage?.imageUrl || "/hero.png"} 
                  alt="Analyse de Code Repo-lens.com" 
                  width={800} 
                  height={600}
                  className="object-contain w-full h-auto rounded-lg"
                  priority
                  unoptimized={heroImage?.imageUrl?.startsWith('/')}
                  data-ai-hint={heroImage?.imageHint || "code analysis"}
                />
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-24 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto mb-20">
              <h2 className="text-3xl lg:text-5xl font-headline font-bold mb-6">Expertise technique instantanée</h2>
              <p className="text-lg opacity-80">Nous combinons l'analyse statique et l'IA générative pour une vision complète de votre codebase.</p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  title: "Analyse de Sécurité",
                  desc: "Détection proactive des vulnérabilités et des mauvaises pratiques de configuration.",
                  icon: ShieldCheck
                },
                {
                  title: "Patterns Architecturaux",
                  desc: "Comprenez la structure réelle de votre application et ses dépendances critiques.",
                  icon: Zap
                },
                {
                  title: "Rapports Actionnables",
                  desc: "Des recommandations concrètes classées par priorité pour vos équipes.",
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
          <p className="text-muted-foreground text-sm">© 2024 Repo-lens.com. Analyse intelligente pour développeurs exigeants.</p>
        </div>
      </footer>
    </div>
  )
}
