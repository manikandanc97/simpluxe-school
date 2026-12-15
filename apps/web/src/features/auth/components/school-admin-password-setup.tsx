"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AlertCircle, Loader2 } from "lucide-react";
import { BrandLogo } from "@/components/brand/brand-logo";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { GoogleOAuthButton } from "./google-oauth-button";

export function SchoolAdminPasswordSetup() {
  const router = useRouter();
  const [accessToken, setAccessToken] = React.useState<string | null>(null);
  const [password, setPassword] = React.useState("");
  const [confirm, setConfirm] = React.useState("");
  const [error, setError] = React.useState<string | null>(null);
  const [submitting, setSubmitting] = React.useState(false);

  React.useEffect(() => {
    const fragment = new URLSearchParams(window.location.hash.replace(/^#/, ""));
    const token = fragment.get("access_token");
    window.history.replaceState(null, "", window.location.pathname);
    const timer = window.setTimeout(() => {
      setAccessToken(token);
      if (!token) setError("This invitation link is invalid or expired.");
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    if (!accessToken) return setError("This invitation link is invalid or expired.");
    if (password.length < 12) return setError("Password must be at least 12 characters.");
    if (password !== confirm) return setError("Passwords do not match.");
    setSubmitting(true);
    setError(null);
    try {
      const csrfResponse = await fetch("/api/auth/csrf", { credentials: "include", cache: "no-store" });
      const csrf = (await csrfResponse.json()) as { csrfToken?: string };
      const response = await fetch("/api/auth/setup-password", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json", "x-csrf-token": csrf.csrfToken ?? "" },
        body: JSON.stringify({ accessToken, password }),
      });
      const body = (await response.json().catch(() => null)) as { error?: string } | null;
      if (!response.ok) throw new Error(body?.error ?? "Unable to set password");
      router.replace("/");
      router.refresh();
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Unable to set password");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="flex min-h-dvh items-center justify-center bg-background px-4 py-10">
      <div className="w-full max-w-md space-y-6">
        <div className="flex justify-center"><Link href="/"><BrandLogo /></Link></div>
        <Card>
          <CardHeader><CardTitle>Finish your setup</CardTitle><CardDescription>Sign in with Google or create a password to accept your School Admin invitation.</CardDescription></CardHeader>
          <CardContent className="space-y-4">
            <GoogleOAuthButton portalId="school-admin" disabled={submitting} />
            <div className="relative flex items-center py-1">
              <div className="grow border-t border-border" />
              <span className="mx-3 shrink-0 text-xs uppercase tracking-wider text-muted-foreground">
                or set a password
              </span>
              <div className="grow border-t border-border" />
            </div>
            <form onSubmit={submit} className="space-y-4">
              {error ? <Alert variant="destructive"><AlertCircle className="size-4" /><AlertDescription>{error}</AlertDescription></Alert> : null}
              <div className="space-y-1.5"><Label htmlFor="new-password">New password</Label><Input id="new-password" type="password" autoComplete="new-password" value={password} onChange={(event) => setPassword(event.target.value)} disabled={submitting} /></div>
              <div className="space-y-1.5"><Label htmlFor="confirm-password">Confirm password</Label><Input id="confirm-password" type="password" autoComplete="new-password" value={confirm} onChange={(event) => setConfirm(event.target.value)} disabled={submitting} /></div>
              <Button type="submit" className="w-full" disabled={submitting}>{submitting ? <><Loader2 className="size-4 animate-spin" /> Saving...</> : "Set password"}</Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
