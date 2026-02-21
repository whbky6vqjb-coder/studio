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
import { Code2, Github, Loader2, AlertCircle } from 'lucide-react';
import Link from 'next/link';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSignUp, setIsSignUp] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [configError, setConfigError] = useState<string | null>(null);
  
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
    let message = "An error occurred during authentication.";
    
    if (error.code === 'auth/operation-not-allowed') {
      const instruction = `The ${provider} sign-in method is not enabled in your Firebase Console. Please go to Authentication > Sign-in method and enable it.`;
      setConfigError(instruction);
      message = instruction;
    } else if (error.code === 'auth/popup-closed-by-user') {
      message = "The sign-in popup was closed before completion.";
    } else if (error.code === 'auth/wrong-password' || error.code === 'auth/user-not-found') {
      message = "Invalid email or password.";
    } else if (error.code === 'auth/email-already-in-use') {
      message = "This email is already registered.";
    } else {
      message = error.message || message;
    }

    toast({
      variant: "destructive",
      title: "Authentication Error",
      description: message,
    });
    setIsSubmitting(false);
  };

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    setIsSubmitting(true);
    setConfigError(null);
    try {
      if (isSignUp) {
        await initiateEmailSignUp(auth, email, password);
      } else {
        await initiateEmailSignIn(auth, email, password);
      }
    } catch (error: any) {
      handleError(error, "Email/Password");
    }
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
      handleError(error, "Anonymous/Guest");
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
            {isSignUp ? 'Create an account to audit your code' : 'Sign in to access your analyses'}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {configError && (
            <Alert variant="destructive" className="mb-4">
              <AlertCircle className="h-4 w-4" />
              <AlertTitle>Configuration Required</AlertTitle>
              <AlertDescription className="text-xs">
                {configError}
              </AlertDescription>
            </Alert>
          )}

          <form onSubmit={handleAuth} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="name@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="h-11"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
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
              {isSubmitting ? <Loader2 className="animate-spin h-5 w-5" /> : (isSignUp ? "Sign Up" : "Sign In")}
            </Button>
          </form>

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-muted" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-card px-2 text-muted-foreground">Or continue with</span>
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
                Guest Access
              </Button>
            </div>
          </div>
        </CardContent>
        <CardFooter className="flex flex-col space-y-4 text-center">
          <button
            onClick={() => setIsSignUp(!isSignUp)}
            className="text-sm text-primary font-medium hover:underline underline-offset-4"
          >
            {isSignUp ? 'Already have an account? Sign In' : "Don't have an account? Sign Up Free"}
          </button>
          <Link href="/" className="text-xs text-muted-foreground hover:text-primary transition-colors">
            Back to Home
          </Link>
        </CardFooter>
      </Card>
    </div>
  );
}