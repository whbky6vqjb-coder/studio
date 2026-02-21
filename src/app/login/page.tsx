'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth, useUser } from '@/firebase';
import { 
  initiateEmailSignIn, 
  initiateEmailSignUp, 
  initiateAnonymousSignIn,
  initiateGithubSignIn 
} from '@/firebase/non-blocking-login';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Code2, Github, Loader2, Mail } from 'lucide-react';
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

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      if (isSignUp) {
        initiateEmailSignUp(auth, email, password);
      } else {
        initiateEmailSignIn(auth, email, password);
      }
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Erreur d'authentification",
        description: error.message || "Une erreur est survenue.",
      });
      setIsSubmitting(false);
    }
  };

  const handleGithubSignIn = () => {
    setIsSubmitting(true);
    try {
      initiateGithubSignIn(auth);
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Erreur GitHub",
        description: error.message,
      });
      setIsSubmitting(false);
    }
  };

  const handleGuestSignIn = () => {
    setIsSubmitting(true);
    try {
      initiateAnonymousSignIn(auth);
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Erreur Invité",
        description: error.message,
      });
      setIsSubmitting(false);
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

          <div className="grid grid-cols-2 gap-4">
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
