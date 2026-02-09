
'use client';

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";

type Mode = "login" | "register";

export function AuthForm({ onAuth }: { onAuth: (user: any) => void }) {
  const [mode, setMode] = useState<Mode>("login");
  const [email, setEmail] = useState("owner@example.com");
  const [password, setPassword] = useState("mypassword");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      // In a real app, you would use the api client:
      // const res =
      //   mode === "login"
      //     ? await api.login(email, password)
      //     : await api.register(email, password);
      // localStorage.setItem("si_token", res.token);
      // localStorage.setItem("si_accountId", res.user.accountId);
      // onAuth(res.user);
      
      // Mock response for demonstration purposes
      await new Promise(resolve => setTimeout(resolve, 1000));
      const mockUser = { id: "user_123", accountId: "acc_123", role: "OWNER" };
      localStorage.setItem("si_token", "JWT_TOKEN_MOCK");
      localStorage.setItem("si_accountId", mockUser.accountId);
      
      toast({
        title: mode === 'login' ? "Login Successful" : "Registration Successful",
        description: "Redirecting...",
      });
      onAuth(mockUser);

    } catch (err: any) {
      const errorMessage = err.message || "Something went wrong";
      setError(errorMessage);
      toast({
        variant: "destructive",
        title: "Authentication Failed",
        description: errorMessage,
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card className="w-full max-w-md mx-auto">
        <CardHeader className="text-center">
            <CardTitle className="text-2xl font-bold">{mode === 'login' ? 'Account Login' : 'Create an Account'}</CardTitle>
            <CardDescription>Enter your details to continue.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" placeholder="owner@example.com" value={email} onChange={e => setEmail(e.target.value)} required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input id="password" type="password" value={password} onChange={e => setPassword(e.target.value)} required />
            </div>
            {error && <p className="text-sm text-destructive">{error}</p>}
            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? "Please wait..." : mode === "login" ? "Login" : "Sign Up"}
            </Button>
          </form>
          <div className="mt-4 text-center text-sm">
            <button
              type="button"
              onClick={() => setMode(mode === "login" ? "register" : "login")}
              className="underline"
            >
              {mode === "login" ? "Need an account? Sign Up" : "Have an account? Login"}
            </button>
          </div>
        </CardContent>
    </Card>
  );
}
