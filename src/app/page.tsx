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
            <Link href="#features" className="text-sm font-medium hover:text-primary transition-colors">Features</Link>
            <Link href="#pricing" className="text-sm font-medium hover:text-primary transition-colors">Pricing</Link>
            <Link href="/dashboard" className="text-sm font-medium hover:text-primary transition-colors">Demo</Link>
          </nav>
          <div className="flex items-center gap-4">
            <Link href="/login" className="text-sm font-medium hidden sm:block">Log in</Link>
            <Button asChild>
              <Link href="/dashboard">Get Started <ArrowRight className="ml-2 h-4 w-4" /></Link>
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
                Understand Any Codebase in <span className="text-primary italic">Seconds</span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-lg leading-relaxed">
                RepoLens uses advanced AI to audit repositories for performance, security, and maintainability. Get professional-grade architectural insights before you commit.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="px-8" asChild>
                  <Link href="/dashboard">Analyze Your First Repo</Link>
                </Button>
                <Button size="lg" variant="outline" className="px-8 border-primary/20 hover:bg-primary/5">
                  <Github className="mr-2 h-5 w-5" /> View on GitHub
                </Button>
              </div>
            </div>
            <div className="relative animate-in fade-in zoom-in duration-1000">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border-8 border-white/50">
                <Image 
                  src={heroImage?.imageUrl || "https://picsum.photos/seed/code-viz-77/800/600"} 
                  alt="AI Code Analysis" 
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
                    <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Security Posture</p>
                    <p className="text-xl font-bold">94% Secure</p>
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
              <h2 className="text-3xl lg:text-5xl font-headline font-bold mb-6">Built for Sophisticated Engineering Teams</h2>
              <p className="text-lg opacity-80">We've combined static analysis with Generative AI to provide a multi-layered view of your repository's health.</p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  title: "Secure Repository Ingestion",
                  desc: "Connect your GitHub or upload ZIP files. Processed in ephemeral sandboxed environments for total privacy.",
                  icon: Github
                },
                {
                  title: "Intelligent File Chunking",
                  desc: "Our engine intelligently partitions code to maintain context while extracting architectural patterns.",
                  icon: Zap
                },
                {
                  title: "Comprehensive Reporting",
                  desc: "Executive summaries, code quality metrics, and performance bottleneck identification in one report.",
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
          <p className="text-muted-foreground text-sm">© 2024 Repo-lens.com. Built for technical investors and developers.</p>
        </div>
      </footer>
    </div>
  )
}
