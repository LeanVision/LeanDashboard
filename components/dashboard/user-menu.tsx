"use client";

import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  User,
  CreditCard,
  Settings,
  HelpCircle,
  LogOut,
  MessageSquare,
  Shield,
  ChevronDown,
} from "lucide-react";

interface UserMenuProps {
  user: {
    email: string;
    fullName?: string;
    avatarUrl?: string;
    subscriptionPlan?: string;
    role?: string;
  };
  onOpenChat?: () => void;
}

const roleLabels: Record<string, string> = {
  super_admin: "Super Admin",
  admin: "Admin",
  manager: "Manager / Analista",
};

const roleColors: Record<string, string> = {
  super_admin: "bg-rose-100 text-rose-700 dark:bg-rose-900 dark:text-rose-300",
  admin: "bg-amber-100 text-amber-700 dark:bg-amber-900 dark:text-amber-300",
  manager: "bg-slate-100 text-slate-700 dark:bg-slate-900 dark:text-slate-300",
};

const planColors: Record<string, string> = {
  free: "bg-muted text-muted-foreground",
  basic: "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300",
  pro: "bg-amber-100 text-amber-700 dark:bg-amber-900 dark:text-amber-300",
  enterprise:
    "bg-emerald-100 text-emerald-700 dark:bg-emerald-900 dark:text-emerald-300",
};

const planNames: Record<string, string> = {
  free: "Gratis",
  basic: "Básico",
  pro: "Pro",
  enterprise: "Enterprise",
};

export function UserMenu({ user, onOpenChat }: UserMenuProps) {
  const router = useRouter();
  const supabase = createClient();

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/auth/login");
    router.refresh();
  };

  const initials = user.fullName
    ? user.fullName
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2)
    : user.email.slice(0, 2).toUpperCase();

  const plan = user.subscriptionPlan || "free";
  const role = user.role || "manager";

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          className="flex items-center gap-3 rounded-full border border-border bg-background px-3 py-2 text-sm transition hover:bg-muted/70"
        >
          <Avatar className="h-9 w-9">
            <AvatarImage src={user.avatarUrl} />
            <AvatarFallback className="text-xs">{initials}</AvatarFallback>
          </Avatar>
          <div className="hidden sm:flex min-w-0 flex-col truncate">
            <span className="truncate font-semibold">
              {user.fullName || user.email.split("@")[0]}
            </span>
          </div>
          <ChevronDown className="h-4 w-4 text-muted-foreground" />
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="end"
        className="w-56 p-2 md:w-64 bg-slate-900 border border-slate-700 shadow-2xl"
      >
        <div className="rounded-[32px] bg-slate-900 p-4 text-white">
          <div className="flex items-center gap-3">
            <Avatar className="h-12 w-12">
              <AvatarImage src={user.avatarUrl} />
              <AvatarFallback className="text-sm">{initials}</AvatarFallback>
            </Avatar>
            <div className="min-w-0">
              <p className="truncate text-base font-semibold">
                {user.fullName || user.email.split("@")[0]}
              </p>
              <p className="truncate text-sm text-muted-foreground">
                {user.email}
              </p>
            </div>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <Badge
              variant="secondary"
              className={`text-[10px] px-2 py-1 ${roleColors[role]}`}
            >
              {roleLabels[role]}
            </Badge>
          </div>
        </div>

        <div className="mt-3 rounded-3xl border border-border bg-background p-2">
          <DropdownMenuItem
            onClick={() => router.push("/settings/profile")}
            className="rounded-xl px-3 py-3"
          >
            <User className="mr-3 h-4 w-4 text-muted-foreground" />
            <span>Mi Perfil</span>
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={() => router.push("/subscription")}
            className="mt-1 rounded-xl px-3 py-3"
          >
            <CreditCard className="mr-3 h-4 w-4 text-muted-foreground" />
            <span>Suscripción</span>
            <Badge
              variant="secondary"
              className={`ml-auto text-[10px] px-2 py-1 ${planColors[plan]}`}
            >
              {planNames[plan]}
            </Badge>
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={() => router.push("/settings")}
            className="mt-1 rounded-xl px-3 py-3"
          >
            <Settings className="mr-3 h-4 w-4 text-muted-foreground" />
            Configuración
          </DropdownMenuItem>
          {(role === "admin" || role === "super_admin") && (
            <DropdownMenuItem
              onClick={() => router.push("/settings/users")}
              className="mt-1 rounded-xl px-3 py-3"
            >
              <Shield className="mr-3 h-4 w-4 text-muted-foreground" />
              Gestión de Usuarios
            </DropdownMenuItem>
          )}
        </div>

        <div className="mt-3 rounded-3xl border border-border bg-background p-2">
          <DropdownMenuItem
            onClick={onOpenChat}
            className="rounded-xl px-3 py-3"
          >
            <MessageSquare className="mr-3 h-4 w-4 text-muted-foreground" />
            Chat con Leena
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={() => router.push("/support")}
            className="mt-1 rounded-xl px-3 py-3"
          >
            <HelpCircle className="mr-3 h-4 w-4 text-muted-foreground" />
            Soporte
          </DropdownMenuItem>
        </div>

        <div className="mt-3 rounded-3xl border border-border bg-background p-2">
          <DropdownMenuItem
            onClick={handleLogout}
            className="rounded-xl px-3 py-3 text-destructive focus:text-destructive"
          >
            <LogOut className="mr-3 h-4 w-4 text-destructive" />
            <span>Cerrar Sesión</span>
          </DropdownMenuItem>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
