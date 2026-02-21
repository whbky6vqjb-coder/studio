
'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth, useUser } from '@/firebase';
import { 
  initiateEmailSignIn, 
  initiateEmailSignUp, 
  initiateAnonymousSignIn,
  initiateGithubSignIn,
  initiateGoogleSignIn
} from '@/firebase/non-blocking-login';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Code2, Github, Loader2 } from 'lucide-react';
import Link from 'next/link';
import { useToast } from '@/hooks/use-toast';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSignUp, setIsSignUp] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const auth = useAuth();
  const { user, isUserLoading } = useUser();
  const router = useRouter();
  const { toast } = useToast();

  useEffect(() => {
    if (user && !isUserLoading) {
      router.push('/dashboard');
    }
  }, [user, isUserLoading, router]);

  const handleError = (error: any, provider: string) => {
    console.error(`Auth error (${provider}):`, error);
    let message = "Une erreur est survenue.";
    
    if (error.code === 'auth/operation-not-allowed') {
      message = `La connexion via ${provider} n'est pas activée dans la console Firebase. Veuillez l'activer dans Authentication > Sign-in method.`;
    } else if (error.code === 'auth/popup-closed-by-user') {
      message = "La fenêtre de connexion a été fermée.";
    } else if (error.code === 'auth/wrong-password' || error.code === 'auth/user-not-found') {
      message = "Email ou mot de passe incorrect.";
    } else if (error.code === 'auth/email-already-in-use') {
      message = "Cet email est déjà utilisé.";
    }

    toast({
      variant: "destructive",
      title: "Erreur d'authentification",
      description: message,
    });
    setIsSubmitting(false);
  };

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    setIsSubmitting(true);
    try {
      if (isSignUp) {
        await initiateEmailSignUp(auth, email, password);
      } else {
        await initiateEmailSignIn(auth, email, password);
      }
    } catch (error: any) {
      handleError(error, "Email");
    }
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
      handleError(error, "Invité");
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
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <Card className="w-full max-w-md shadow-2xl border-2 border-primary/10">
        <CardHeader className="space-y-1 text-center">
          <div className="flex justify-center mb-4">
            <div className="bg-primary text-primary-foreground p-3 rounded-2xl shadow-lg">
              <Code2 size={32} />
            </div>
          </div>
          <CardTitle className="text-3xl font-headline font-bold tracking-tight">RepoLens AI</CardTitle>
          <CardDescription>
            {isSignUp ? 'Créez un compte pour auditer votre code' : 'Connectez-vous pour accéder à vos analyses'}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <form onSubmit={handleAuth} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="nom@exemple.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="h-11"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Mot de passe</Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="h-11"
              />
            </div>
            <Button type="submit" className="w-full h-11 text-base font-semibold shadow-md" disabled={isSubmitting}>
              {isSubmitting ? <Loader2 className="animate-spin h-5 w-5" /> : (isSignUp ? "S'inscrire" : "Se connecter")}
            </Button>
          </form>

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-muted" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-card px-2 text-muted-foreground">Ou continuer avec</span>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3">
            <Button 
              variant="outline" 
              className="h-11 bg-white hover:bg-slate-50 border-slate-200" 
              onClick={handleGoogleSignIn} 
              disabled={isSubmitting}
            >
              <svg className="mr-2 h-5 w-5" viewBox="0 0 24 24">
                <path
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  fill="#4285F4"
                />
                <path
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  fill="#34A853"
                />
                <path
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"
                  fill="#FBBC05"
                />
                <path
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.66l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  fill="#EA4335"
                />
              </svg>
              Google
            </Button>
            <div className="grid grid-cols-2 gap-3">
              <Button 
                variant="outline" 
                className="h-11 bg-white hover:bg-slate-50 border-slate-200" 
                onClick={handleGithubSignIn} 
                disabled={isSubmitting}
              >
                <Github className="mr-2 h-5 w-5" /> GitHub
              </Button>
              <Button 
                variant="outline" 
                className="h-11 bg-white hover:bg-slate-50 border-slate-200" 
                onClick={handleGuestSignIn} 
                disabled={isSubmitting}
              >
                Accès Invité
              </Button>
            </div>
          </div>
        </CardContent>
        <CardFooter className="flex flex-col space-y-4 text-center">
          <button
            onClick={() => setIsSignUp(!isSignUp)}
            className="text-sm text-primary font-medium hover:underline underline-offset-4"
          >
            {isSignUp ? 'Déjà un compte ? Connectez-vous' : "Pas de compte ? Inscrivez-vous gratuitement"}
          </button>
          <Link href="/" className="text-xs text-muted-foreground hover:text-primary transition-colors">
            Retour à l'accueil
          </Link>
        </CardFooter>
      </Card>
    </div>
  );
}
