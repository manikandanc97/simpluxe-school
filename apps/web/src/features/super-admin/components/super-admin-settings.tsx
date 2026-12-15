"use client";

import {
  AlertCircle,
  Bell,
  Clock,
  CreditCard,
  Info,
  Lock,
  Settings,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { SettingsDataResponse } from "../lib/super-admin-api";

interface SuperAdminSettingsProps {
  data: SettingsDataResponse | null;
  error?: string | null;
}

function UnavailableSettingsCard({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-[12px] border border-[#e2e9ed] bg-white p-6 shadow-[0px_3px_10px_0px_rgba(15,43,64,0.03)]">
      <div className="flex items-start gap-3">
        <div
          aria-hidden="true"
          className="flex size-9 shrink-0 items-center justify-center rounded-[10px] bg-[#f4f7fb] text-[#526a7a]"
        >
          <Info className="size-[18px]" strokeWidth={1.85} />
        </div>
        <div className="space-y-1">
          <h2 className="text-[16px] font-semibold text-[#102c40]">{title}</h2>
          <p className="text-[13px] leading-relaxed text-[#526a7a]">
            {description}
          </p>
        </div>
      </div>
    </div>
  );
}

export function SuperAdminSettings({
  data,
  error = null,
}: SuperAdminSettingsProps) {
  if (!data) {
    return (
      <div className="space-y-6">
        <div className="space-y-1.5">
          <h1 className="text-[28px] leading-tight font-semibold tracking-tight text-[#102c40] sm:text-[32px]">
            System Settings
          </h1>
          <p className="text-[15px] leading-snug text-[#526a7a]">
            Review implemented platform configuration and security posture.
          </p>
        </div>

        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-[12px] border border-red-200 bg-red-50 p-4 text-[13px] font-medium text-red-700"
        >
          <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          <span>{error ?? "Unable to load system settings."}</span>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="space-y-1.5">
        <h1 className="text-[28px] leading-tight font-semibold tracking-tight text-[#102c40] sm:text-[32px]">
          System Settings
        </h1>
        <p className="text-[15px] leading-snug text-[#526a7a]">
          Review implemented platform configuration and security posture.
        </p>
      </div>

      <Tabs defaultValue="general" className="gap-5">
        <div className="overflow-x-auto pb-1">
          <TabsList className="h-auto min-w-max rounded-[10px] border border-[#e2e9ed] bg-white p-1 shadow-[0px_2px_6px_0px_rgba(15,43,64,0.03)]">
            <TabsTrigger
              value="general"
              className="h-8 gap-2 rounded-[7px] px-3.5 text-[13px] font-medium text-[#526a7a] data-active:bg-[#e3f2fa] data-active:text-[#086b98] data-active:shadow-none"
            >
              <Settings className="size-4" strokeWidth={1.85} />
              <span>General</span>
            </TabsTrigger>

            <TabsTrigger
              value="billing"
              className="h-8 gap-2 rounded-[7px] px-3.5 text-[13px] font-medium text-[#526a7a] data-active:bg-[#e3f2fa] data-active:text-[#086b98] data-active:shadow-none"
            >
              <CreditCard className="size-4" strokeWidth={1.85} />
              <span>Billing</span>
            </TabsTrigger>

            <TabsTrigger
              value="notifications"
              className="h-8 gap-2 rounded-[7px] px-3.5 text-[13px] font-medium text-[#526a7a] data-active:bg-[#e3f2fa] data-active:text-[#086b98] data-active:shadow-none"
            >
              <Bell className="size-4" strokeWidth={1.85} />
              <span>Notifications</span>
            </TabsTrigger>

            <TabsTrigger
              value="security"
              className="h-8 gap-2 rounded-[7px] px-3.5 text-[13px] font-medium text-[#526a7a] data-active:bg-[#e3f2fa] data-active:text-[#086b98] data-active:shadow-none"
            >
              <ShieldCheck className="size-4" strokeWidth={1.85} />
              <span>Security</span>
            </TabsTrigger>

            <TabsTrigger
              value="maintenance"
              className="h-8 gap-2 rounded-[7px] px-3.5 text-[13px] font-medium text-[#526a7a] data-active:bg-[#e3f2fa] data-active:text-[#086b98] data-active:shadow-none"
            >
              <Wrench className="size-4" strokeWidth={1.85} />
              <span>Maintenance</span>
            </TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="general" className="space-y-4">
          <div className="rounded-[12px] border border-[#e2e9ed] bg-white p-6 shadow-[0px_3px_10px_0px_rgba(15,43,64,0.03)]">
            <div className="flex items-center gap-3 border-b border-[#e2e9ed] pb-4">
              <div className="flex size-9 items-center justify-center rounded-[10px] bg-[#e3f2fa] text-[#086b98]">
                <Clock className="size-[18px]" strokeWidth={1.85} />
              </div>
              <div>
                <h2 className="text-[16px] font-semibold text-[#102c40]">
                  Platform runtime defaults
                </h2>
                <p className="text-[13px] text-[#526a7a]">
                  Active system defaults enforced by the backend.
                </p>
              </div>
            </div>

            <dl className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="rounded-[10px] border border-[#e2e9ed] bg-[#f9fbfc] p-4">
                <dt className="text-[12px] font-semibold text-[#526a7a]">
                  Default timezone
                </dt>
                <dd className="mt-1 font-mono text-[14px] font-semibold text-[#102c40]">
                  {data.defaultTimezone}
                </dd>
              </div>
              <div className="rounded-[10px] border border-[#e2e9ed] bg-[#f9fbfc] p-4">
                <dt className="text-[12px] font-semibold text-[#526a7a]">
                  Registered schools
                </dt>
                <dd className="mt-1 text-[18px] font-semibold text-[#102c40] tabular-nums">
                  {data.summary.totalSchools}
                </dd>
              </div>
              <div className="rounded-[10px] border border-[#e2e9ed] bg-[#f9fbfc] p-4">
                <dt className="text-[12px] font-semibold text-[#526a7a]">
                  Active schools
                </dt>
                <dd className="mt-1 text-[18px] font-semibold text-[#187653] tabular-nums">
                  {data.summary.activeSchools}
                </dd>
              </div>
            </dl>
          </div>

          <UnavailableSettingsCard
            title="Editable general settings are not enabled yet"
            description="Platform branding and contact configuration persistence APIs are not implemented yet."
          />
        </TabsContent>

        <TabsContent value="billing" className="space-y-4">
          <div className="rounded-[12px] border border-[#e2e9ed] bg-white p-6 shadow-[0px_3px_10px_0px_rgba(15,43,64,0.03)]">
            <h2 className="text-[16px] font-semibold text-[#102c40]">
              Parent subscription rate
            </h2>
            <p className="mt-1 text-[13px] text-[#526a7a]">
              Annual subscription estimates use ₹{data.ratePerStudentInr} per
              eligible student per year. Parents pay Simpluxe directly.
            </p>
          </div>

          <UnavailableSettingsCard
            title="Billing configuration is not enabled yet"
            description="Invoicing, payment gateway integration, and editable pricing configuration are not implemented yet."
          />
        </TabsContent>

        <TabsContent value="notifications">
          <UnavailableSettingsCard
            title="Notification preferences are not enabled yet"
            description="Email, push, and renewal reminder delivery pipelines are not implemented yet."
          />
        </TabsContent>

        <TabsContent value="security">
          <div className="rounded-[12px] border border-[#e2e9ed] bg-white p-6 shadow-[0px_3px_10px_0px_rgba(15,43,64,0.03)]">
            <div className="flex items-center gap-3 border-b border-[#e2e9ed] pb-4">
              <div className="flex size-9 items-center justify-center rounded-[10px] bg-[#e3f2fa] text-[#086b98]">
                <Lock className="size-[18px]" strokeWidth={1.85} />
              </div>
              <div>
                <h2 className="text-[16px] font-semibold text-[#102c40]">
                  Active security controls
                </h2>
                <p className="text-[13px] text-[#526a7a]">
                  Enforced across the NestJS API, Next.js BFF, and PostgreSQL.
                </p>
              </div>
            </div>

            <dl className="mt-4 divide-y divide-[#e2e9ed] text-[13px]">
              <div className="flex items-center justify-between py-3">
                <dt className="text-[#526a7a]">Platform Super Admins</dt>
                <dd className="font-semibold text-[#102c40] tabular-nums">
                  {data.summary.superAdminCount}
                </dd>
              </div>
              <div className="flex items-center justify-between py-3">
                <dt className="text-[#526a7a]">Session transport</dt>
                <dd className="font-semibold text-[#102c40]">
                  HttpOnly encrypted BFF cookies + CSRF
                </dd>
              </div>
              <div className="flex items-center justify-between py-3">
                <dt className="text-[#526a7a]">Database isolation</dt>
                <dd className="font-semibold text-[#102c40]">
                  Forced RLS (`app_backend` NOBYPASSRLS)
                </dd>
              </div>
              <div className="flex items-center justify-between py-3">
                <dt className="text-[#526a7a]">Audit logging</dt>
                <dd className="font-semibold text-[#102c40]">
                  Append-only `app.audit_logs`
                </dd>
              </div>
            </dl>
          </div>
        </TabsContent>

        <TabsContent value="maintenance">
          <UnavailableSettingsCard
            title="Maintenance mode controls are not enabled yet"
            description="Platform-wide maintenance toggles and scheduled downtime banners are not implemented yet."
          />
        </TabsContent>
      </Tabs>
    </div>
  );
}
