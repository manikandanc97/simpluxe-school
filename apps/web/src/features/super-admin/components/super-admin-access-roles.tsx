"use client";

import * as React from "react";
import { AlertCircle, Info, ShieldCheck, Users } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type {
  AccessRolesDataResponse,
  AccessUserRecord,
} from "../lib/super-admin-api";
import { AccessRolesSummaryCards } from "./access-roles-summary-cards";
import { AccessUserDetailDialog } from "./access-user-detail-dialog";
import { AccessUsersTable } from "./access-users-table";
import { RolesPermissionsView } from "./roles-permissions-view";

interface SuperAdminAccessRolesProps {
  data: AccessRolesDataResponse | null;
  error?: string | null;
  currentUserEmail?: string;
}

export function SuperAdminAccessRoles({
  data,
  error = null,
  currentUserEmail,
}: SuperAdminAccessRolesProps) {
  const [viewingUser, setViewingUser] = React.useState<AccessUserRecord | null>(
    null,
  );

  function isCurrentUser(user: AccessUserRecord): boolean {
    if (!currentUserEmail) {
      return false;
    }
    return (
      user.email.trim().toLowerCase() === currentUserEmail.trim().toLowerCase()
    );
  }

  if (!data) {
    return (
      <div className="space-y-6">
        <div className="space-y-1.5">
          <h1 className="text-[28px] leading-tight font-semibold tracking-tight text-[#102c40] sm:text-[32px]">
            Access &amp; Roles
          </h1>
          <p className="text-[15px] leading-snug text-[#526a7a]">
            Review platform administrators, school memberships, and role scopes.
          </p>
        </div>

        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-[12px] border border-red-200 bg-red-50 p-4 text-[13px] font-medium text-red-700"
        >
          <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          <span>{error ?? "Unable to load access & roles."}</span>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="space-y-1.5">
        <h1 className="text-[28px] leading-tight font-semibold tracking-tight text-[#102c40] sm:text-[32px]">
          Access &amp; Roles
        </h1>
        <p className="text-[15px] leading-snug text-[#526a7a]">
          Review platform administrators, school memberships, and role scopes.
        </p>
      </div>

      <div className="flex items-start gap-2.5 rounded-[12px] border border-[#dce9f1] bg-[#f2f8fc] px-4 py-3 text-[13px] text-[#526a7a]">
        <Info
          className="mt-0.5 size-4 shrink-0 text-[#086b98]"
          aria-hidden="true"
        />
        <span>
          User invitations and role mutations are not implemented yet. Accounts
          below reflect live database users and school memberships in read-only
          mode.
        </span>
      </div>

      <AccessRolesSummaryCards
        platformAdminsCount={data.summary.platformAdminsCount}
        schoolAdminsCount={data.summary.schoolAdminsCount}
        activeAccountsCount={data.summary.activeAccountsCount}
        suspendedAccountsCount={data.summary.suspendedAccountsCount}
        totalAccountsCount={data.summary.totalAccountsCount}
      />

      <Tabs defaultValue="users" className="gap-5">
        <TabsList className="h-auto rounded-[10px] border border-[#e2e9ed] bg-white p-1 shadow-[0px_2px_6px_0px_rgba(15,43,64,0.03)]">
          <TabsTrigger
            value="users"
            className="h-8 gap-2 rounded-[7px] px-3.5 text-[13px] font-medium text-[#526a7a] data-active:bg-[#e3f2fa] data-active:text-[#086b98] data-active:shadow-none"
          >
            <Users className="size-4" strokeWidth={1.85} />
            <span>Users &amp; Memberships</span>
          </TabsTrigger>
          <TabsTrigger
            value="roles"
            className="h-8 gap-2 rounded-[7px] px-3.5 text-[13px] font-medium text-[#526a7a] data-active:bg-[#e3f2fa] data-active:text-[#086b98] data-active:shadow-none"
          >
            <ShieldCheck className="size-4" strokeWidth={1.85} />
            <span>Roles &amp; Permissions</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="users">
          <AccessUsersTable
            users={data.accounts}
            schools={data.schools}
            currentUserEmail={currentUserEmail}
            onViewUser={setViewingUser}
          />
        </TabsContent>

        <TabsContent value="roles">
          <RolesPermissionsView roleCounts={data.summary.roleCounts} />
        </TabsContent>
      </Tabs>

      <AccessUserDetailDialog
        user={viewingUser}
        isCurrentUser={viewingUser ? isCurrentUser(viewingUser) : false}
        onClose={() => setViewingUser(null)}
      />
    </div>
  );
}
