"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { UserMenu } from "@/components/dashboard/user-menu";
import { ThemeToggle } from "@/components/theme-toggle";
import { ArrowLeft } from "lucide-react";

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  backHref?: string;
  backLabel?: string;
}

interface UserData {
  email: string;
  fullName?: string;
  avatarUrl?: string;
  subscriptionPlan?: string;
  role?: string;
}

export function PageHeader({
  title,
  subtitle,
  backHref,
  backLabel,
}: PageHeaderProps) {
  const router = useRouter();
  const [user, setUser] = useState<UserData | null>(null);

  useEffect(() => {
    const fetchUser = async () => {
      const supabase = createClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        return;
      }

      const { data: profile } = await supabase
        .from("user_profiles")
        .select("full_name, avatar_url, subscription_plan, role")
        .eq("id", user.id)
        .single();

      setUser({
        email: user.email || "",
        fullName: profile?.full_name || user.user_metadata?.full_name,
        avatarUrl: profile?.avatar_url,
        subscriptionPlan: profile?.subscription_plan || "free",
        role: profile?.role || "manager",
      });
    };

    fetchUser();
  }, []);

  return (
    <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between mb-8">
      <div>
        <p className="text-sm text-muted-foreground">{subtitle || ""}</p>
        <h1 className="text-3xl font-bold tracking-tight">{title}</h1>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        {backHref && (
          <Button
            variant="outline"
            className="gap-2"
            onClick={() => router.push(backHref)}
          >
            <ArrowLeft className="h-4 w-4" />
            {backLabel || "Volver"}
          </Button>
        )}
        <ThemeToggle />
        {user && <UserMenu user={user} />}
      </div>
    </div>
  );
}
