"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, ArrowLeft, Loader2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { BrandLogo } from "@/components/brand/brand-logo";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { portalConfigs } from "@/config/navigation";
import { schoolAdminLoginSchema, signInSchoolAdmin, type SchoolAdminLoginValues, type SchoolChoice } from "../lib/school-admin-login";

export function SchoolAdminLoginForm() {
  const router = useRouter();
  const portal = portalConfigs["school-admin"];
  const Icon = portal.icon;
  const [authError, setAuthError] = React.useState<string | null>(null);
  const [schools, setSchools] = React.useState<SchoolChoice[]>([]);
  const [selectedSchoolId, setSelectedSchoolId] = React.useState("");
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<SchoolAdminLoginValues>({
    resolver: zodResolver(schoolAdminLoginSchema),
    defaultValues: { email: "", password: "" },
  });

  async function onSubmit(values: SchoolAdminLoginValues) {
    setAuthError(null);
    const result = await signInSchoolAdmin(values, selectedSchoolId || undefined);
    if (!result.ok) {
      if (result.schools?.length) {
        setSchools(result.schools);
        setSelectedSchoolId(result.schools[0].id);
      }
      setAuthError(result.error);
      toast.error("Sign in failed", { description: result.error });
      return;
    }
    router.replace("/school-admin");
    router.refresh();
  }

  return (
    <div className="flex min-h-dvh items-center justify-center bg-background px-4 py-10">
      <div className="w-full max-w-md space-y-6">
        <div className="flex justify-center"><Link href="/" className="rounded-md focus-visible:ring-2 focus-visible:ring-ring"><BrandLogo /></Link></div>
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between"><div className="flex size-10 items-center justify-center rounded-lg bg-secondary text-primary"><Icon className="size-5" /></div><Badge variant="secondary">{portal.shortLabel}</Badge></div>
            <CardTitle className="pt-2 text-lg">School Admin Login</CardTitle>
            <CardDescription>Use the account assigned to your school.</CardDescription>
          </CardHeader>
          <form onSubmit={handleSubmit(onSubmit)} noValidate>
            <CardContent className="space-y-4">
              {authError ? <Alert variant="destructive"><AlertCircle className="size-4" /><AlertDescription>{authError}</AlertDescription></Alert> : null}
              <div className="space-y-1.5"><Label htmlFor="school-admin-email">Email</Label><Input id="school-admin-email" type="email" autoComplete="email" disabled={isSubmitting} aria-invalid={Boolean(errors.email)} {...register("email")} />{errors.email ? <p className="text-xs text-destructive">{errors.email.message}</p> : null}</div>
              <div className="space-y-1.5"><Label htmlFor="school-admin-password">Password</Label><Input id="school-admin-password" type="password" autoComplete="current-password" disabled={isSubmitting} aria-invalid={Boolean(errors.password)} {...register("password")} />{errors.password ? <p className="text-xs text-destructive">{errors.password.message}</p> : null}</div>
              {schools.length > 0 ? (
                <div className="space-y-1.5">
                  <Label htmlFor="school-admin-school">School</Label>
                  <select
                    id="school-admin-school"
                    value={selectedSchoolId}
                    onChange={(event) => setSelectedSchoolId(event.target.value)}
                    disabled={isSubmitting}
                    className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
                  >
                    {schools.map((school) => (
                      <option key={school.id} value={school.id}>{school.name}{school.code ? ` (${school.code})` : ""}</option>
                    ))}
                  </select>
                </div>
              ) : null}
            </CardContent>
            <CardFooter className="mt-4 flex-col gap-3">
              <Button type="submit" className="w-full" disabled={isSubmitting}>{isSubmitting ? <><Loader2 className="size-4 animate-spin" /> Signing in...</> : "Sign in"}</Button>
              <Button type="button" variant="outline" size="sm" nativeButton={false} render={<Link href="/" />} className="self-start"><ArrowLeft className="size-3.5" /> All Portals</Button>
            </CardFooter>
          </form>
        </Card>
      </div>
    </div>
  );
}
