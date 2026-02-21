'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth, useUser } from '@/firebase';
import { 
  initiateAnonymousSignIn,
  initiateGithubSignIn,
  initiateGoogleSignIn
} from '@/firebase/non-blocking-login';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Github, Loader2, AlertCircle, ExternalLink, Copy, Check, Info, ShieldCheck } from 'lucide-react';
import Link from 'next/link';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Logo } from '@/components/Logo';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export default function LoginPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [configError, setConfigError] = useState<{provider: string, message: string} | null>(null);
  const [copied, setCopied] = useState(false);
  
  const auth = useAuth();
  const { user, isUserLoading } = useUser();
  const router = useRouter();
  const { toast } = useToast();

  const callbackUrl = "https://studio-2857833926-91d2d.firebaseapp.com/__/auth/handler";

  useEffect(() => {
    if (user && !isUserLoading) {
      router.push('/dashboard');
    }
  }, [user, isUserLoading, router]);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(callbackUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    toast({
      description: "URL de rappel copiée !",
    });
  };

  const handleError = (error: any, provider: string) => {
    console.error(`Auth error (${provider}):`, error);
    let message = "Une erreur est survenue lors de l'authentification.";
    
    // Check for common configuration errors
    if (error.code === 'auth/operation-not-allowed' || error.message?.includes('operation-not-allowed')) {
      setConfigError({
        provider,
        message: `La connexion via ${provider} n'est pas encore activée dans votre console Firebase.`
      });
    } else if (error.code === 'auth/popup-closed-by-user') {
      message = "La fenêtre de connexion a été fermée.";
    }

    toast({
      variant: "destructive",
      title: "Erreur d'authentification",
      description: message,
    });
    setIsSubmitting(false);
  };

  const handleGoogleSignIn = async () => {
    if (isSubmitting) return;
    setIsSubmitting(true);
    setConfigError(null);
    try {
      await initiateGoogleSignIn(auth);
    } catch (error: any) {
      handleError(error, "Google");
    }
  };

  const handleGithubSignIn = async () => {
    if (isSubmitting) return;
    setIsSubmitting(true);
    setConfigError(null);
    try {
      await initiateGithubSignIn(auth);
    } catch (error: any) {
      handleError(error, "GitHub");
    }
  };

  const handleGuestSignIn = async () => {
    if (isSubmitting) return;
    setIsSubmitting(true);
    setConfigError(null);
    try {
      await initiateAnonymousSignIn(auth);
    } catch (error: any) {
      handleError(error, "Accès Invité");
    }
  };

  if (isUserLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4 font-body">
      <Card className="w-full max-w-md shadow-2xl border-border bg-card/50 backdrop-blur-sm">
        <CardHeader className="space-y-1 text-center">
          <div className="flex justify-center mb-6">
            <Logo size={64} className="text-primary" />
          </div>
          <CardTitle className="text-3xl font-headline font-bold tracking-tight">RepoLens AI</CardTitle>
          <CardDescription>
            Analyse intelligente de code pour experts
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {configError && (
            <Alert variant="destructive" className="bg-destructive/5 border-destructive/20 animate-in fade-in slide-in-from-top-2">
              <AlertCircle className="h-4 w-4" />
              <AlertTitle className="font-bold">Problème de Configuration</AlertTitle>
              <AlertDescription className="text-xs mt-2 space-y-4">
                <p>Si vous voyez une <strong>erreur 404 sur GitHub</strong>, c&apos;est que l&apos;ID Client est invalide ou l&apos;application est mal configurée.</p>
                
                <Accordion type="single" collapsible className="w-full">
                  <AccordionItem value="steps" className="border-none">
                    <AccordionTrigger className="py-2 text-[10px] hover:no-underline font-bold uppercase tracking-wider">
                      <div className="flex items-center gap-2">
                        <Info size={12} /> Guide de résolution 404
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="space-y-3 pt-2">
                      <div className="bg-white/50 p-3 rounded border border-destructive/20 space-y-2">
                        <p className="font-semibold text-foreground">1. Vérifier l&apos;ID Client</p>
                        <p>Retournez sur GitHub &gt; Developer Settings. L&apos;ID Client doit être EXACTEMENT celui saisi dans Firebase (actuellement : <code>Ov23liXUTRItOjEevOjX</code>).</p>
                      </div>
                      <div className="bg-white/50 p-3 rounded border border-destructive/20 space-y-2">
                        <p className="font-semibold text-foreground">2. URL de rappel (Callback)</p>
                        <p>Dans GitHub, ce champ doit être :</p>
                        <div className="flex items-center gap-2">
                          <code className="bg-muted px-2 py-1 rounded flex-1 truncate text-[10px]">{callbackUrl}</code>
                          <Button size="icon" variant="ghost" className="h-7 w-7" onClick={copyToClipboard}>
                            {copied ? <Check size={14} className="text-green-600" /> : <Copy size={14} />}
                          </Button>
                        </div>
                      </div>
                      <div className="bg-white/50 p-3 rounded border border-destructive/20 space-y-1 text-foreground">
                        <p className="font-semibold">3. Domaines Autorisés</p>
                        <p>Dans Firebase &gt; Authentication &gt; Settings, ajoutez votre domaine personnalisé <code>repo-lens.ai</code>.</p>
                      </div>
                      <a 
                        href="https://console.firebase.google.com/project/studio-2857833926-91d2d/authentication/providers" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-1 text-primary underline font-bold py-2 bg-primary/5 rounded-md"
                      >
                        Ouvrir la console Firebase <ExternalLink size={12} />
                      </a>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </AlertDescription>
            </Alert>
          )}

          <div className="grid grid-cols-1 gap-4">
            <Button 
              variant="outline" 
              className="h-12 bg-white hover:bg-accent border-input text-base font-medium shadow-sm transition-all hover:translate-y-[-1px]" 
              onClick={handleGoogleSignIn} 
              disabled={isSubmitting}
            >
              <svg className="mr-3 h-5 w-5" viewBox="0 0 24 24">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.66l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
              Continuer avec Google
            </Button>
            
            <Button 
              variant="outline" 
              className="h-12 bg-white hover:bg-accent border-input text-base font-medium shadow-sm transition-all hover:translate-y-[-1px]" 
              onClick={handleGithubSignIn} 
              disabled={isSubmitting}
            >
              <Github className="mr-3 h-5 w-5" /> Continuer avec GitHub
            </Button>

            <div className="relative my-4">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-muted" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-card px-2 text-muted-foreground font-medium">Ou accès sans friction</span>
              </div>
            </div>

            <Button 
              variant="ghost" 
              className="h-12 hover:bg-primary/5 text-muted-foreground hover:text-primary transition-all font-medium border border-transparent hover:border-primary/20" 
              onClick={handleGuestSignIn} 
              disabled={isSubmitting}
            >
              <ShieldCheck className="mr-3 h-5 w-5 opacity-50" /> Continuer en tant qu&apos;invité
            </Button>
          </div>
        </CardContent>
        <CardFooter className="flex flex-col gap-4 justify-center border-t bg-muted/5 py-6 rounded-b-lg text-center">
          <p className="text-[10px] text-muted-foreground max-w-[250px]">
            En utilisant RepoLens AI, vous acceptez nos conditions de service et notre politique de confidentialité.
          </p>
          <Link href="/" className="text-xs text-primary hover:underline font-bold">
            Retour à l&apos;accueil
          </Link>
        </CardFooter>
      </Card>
    </div>
  );
}
