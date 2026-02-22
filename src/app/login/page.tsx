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
import { Github, Loader2, AlertCircle, ExternalLink, Copy, Check, ShieldCheck, HelpCircle, Info } from 'lucide-react';
import Link from 'next/link';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Logo } from '@/components/Logo';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export default function LoginPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);
  const [mounted, setMounted] = useState(false);
  
  const auth = useAuth();
  const { user, isUserLoading } = useUser();
  const router = useRouter();
  const { toast } = useToast();

  const callbackUrl = "https://studio-2857833926-91d2d.firebaseapp.com/__/auth/handler";

  useEffect(() => {
    setMounted(true);
    if (user && !isUserLoading) {
      router.push('/dashboard');
    }
  }, [user, isUserLoading, router]);

  const copyToClipboard = () => {
    if (typeof navigator !== 'undefined') {
      navigator.clipboard.writeText(callbackUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
      toast({
        description: "URL de rappel copiée !",
      });
    }
  };

  const handleError = (error: any, provider: string) => {
    console.error(`Auth error (${provider}):`, error);
    let message = "Une erreur est survenue lors de l'authentification.";
    
    if (error.code === 'auth/operation-not-allowed' || error.message?.includes('operation-not-allowed')) {
      message = `La connexion via ${provider} n'est pas encore activée dans votre console Firebase. Vérifiez que l'ID et le Secret sont bien enregistrés.`;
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
    try {
      await initiateGoogleSignIn(auth);
    } catch (error: any) {
      handleError(error, "Google");
    }
  };

  const handleGithubSignIn = async () => {
    if (isSubmitting) return;
    setIsSubmitting(true);
    try {
      await initiateGithubSignIn(auth);
    } catch (error: any) {
      handleError(error, "GitHub");
    }
  };

  const handleGuestSignIn = async () => {
    if (isSubmitting) return;
    setIsSubmitting(true);
    try {
      await initiateAnonymousSignIn(auth);
    } catch (error: any) {
      handleError(error, "Accès Invité");
    }
  };

  if (isUserLoading || !mounted) {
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

          <Accordion type="single" collapsible className="w-full border rounded-lg bg-muted/20">
            <AccordionItem value="debug" className="border-none">
              <AccordionTrigger className="px-4 py-2 text-xs font-semibold hover:no-underline">
                <div className="flex items-center gap-2">
                  <HelpCircle size={14} className="text-muted-foreground" />
                  <span>Résoudre l&apos;erreur 404 GitHub</span>
                </div>
              </AccordionTrigger>
              <AccordionContent className="px-4 pb-4 space-y-4">
                <Alert variant="destructive" className="bg-white border-destructive/20 mt-2">
                  <AlertCircle className="h-4 w-4" />
                  <AlertTitle className="text-xs font-bold underline">URGENT : Vérifiez le type d&apos;application</AlertTitle>
                  <AlertDescription className="text-[10px] space-y-3 mt-1">
                    <p className="font-bold text-destructive">Une 404 sur GitHub signifie que l&apos;ID Client est inconnu.</p>
                    <div className="space-y-2">
                      <div className="bg-muted p-2 rounded border-l-2 border-primary">
                        <p className="font-bold">1. OAuth App vs GitHub App</p>
                        <p className="mt-1">Sur GitHub, allez bien dans <strong>OAuth Apps</strong> et NON dans GitHub Apps. Firebase ne supporte que les OAuth Apps.</p>
                      </div>
                      <div className="bg-muted p-2 rounded">
                        <p className="font-bold">2. Vérifiez l&apos;ID Client</p>
                        <code className="block mt-1 font-mono text-[10px] bg-white p-1 rounded select-all">Ov23liXUTRItOjEevOjX</code>
                        <p className="mt-1">Vérifiez qu&apos;il n&apos;y a aucun espace dans la console Firebase.</p>
                      </div>
                      <div className="bg-muted p-2 rounded">
                        <p className="font-bold">3. Callback URL exacte</p>
                        <div className="flex items-center gap-1 mt-1">
                          <code className="flex-1 font-mono text-[9px] truncate">{callbackUrl}</code>
                          <Button size="icon" variant="ghost" className="h-6 w-6" onClick={copyToClipboard}>
                            {copied ? <Check size={12} className="text-green-600" /> : <Copy size={12} />}
                          </Button>
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col gap-2 mt-2">
                      <a 
                        href="https://github.com/settings/developers" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1 bg-primary text-white p-2 rounded text-[10px] font-bold"
                      >
                        Ouvrir GitHub Developer Settings <ExternalLink size={10} />
                      </a>
                    </div>
                  </AlertDescription>
                </Alert>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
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
