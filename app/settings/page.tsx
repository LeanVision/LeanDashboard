"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { LeenaChat, LeenaChatButton } from "@/components/dashboard/leena-chat";
import {
  Card,
  CardContent,
  CardHeader,
  CardDescription,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { PageHeader } from "@/components/dashboard/page-header";

const roleLabels: Record<string, string> = {
  super_admin: "Super Admin",
  admin: "Admin",
  manager: "Manager / Analista",
};

export default function SettingsPage() {
  const [role, setRole] = useState("manager");
  const [isLoading, setIsLoading] = useState(true);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const fetchProfile = async () => {
      const supabase = createClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (user) {
        const { data: profile } = await supabase
          .from("user_profiles")
          .select("role")
          .eq("id", user.id)
          .single();

        setRole(profile?.role || "manager");
      }
      setIsLoading(false);
    };

    fetchProfile();
  }, []);

  return (
    <main className="min-h-screen bg-background bg-gradient-dark-radial">
      <div className="container mx-auto px-4 py-8">
        <PageHeader
          title="Ajustes de tu cuenta"
          subtitle="Configuración"
          backHref="/dashboard"
          backLabel="Dashboard"
        />

        <div className="grid gap-6 lg:grid-cols-3">
          <Card className="border-border/50">
            <CardHeader>
              <CardTitle>Perfil</CardTitle>
              <CardDescription>
                Actualiza tu información básica y tu cuenta.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="rounded-2xl bg-muted px-4 py-3">
                <p className="text-sm text-muted-foreground">Rol asignado</p>
                <Badge className="mt-2 inline-flex px-2 py-1 text-xs font-semibold uppercase">
                  {roleLabels[role]}
                </Badge>
              </div>
              <Button asChild className="w-full">
                <Link href="/settings/profile">Editar perfil</Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="border-border/50">
            <CardHeader>
              <CardTitle>Suscripción</CardTitle>
              <CardDescription>Controla tu plan y pagos.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground">
                Puedes revisar los planes activos y actualizar tu cuenta cuando
                quieras.
              </p>
              <Button asChild className="w-full">
                <Link href="/subscription">Ver planes</Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="border-border/50">
            <CardHeader>
              <CardTitle>Soporte</CardTitle>
              <CardDescription>Asistencia y recursos</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground">
                Si necesitas ayuda, puedes ir al chat o al centro de soporte.
              </p>
              <Button asChild className="w-full">
                <Link href="/support">Ir a soporte</Link>
              </Button>
            </CardContent>
          </Card>
        </div>

        {(role === "admin" || role === "super_admin") && (
          <div className="mt-8">
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle>Administración</CardTitle>
                <CardDescription>
                  Acceso extendido para administradores.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  Los administradores pueden revisar la gestión de usuarios y
                  permisos.
                </p>
                <Button asChild className="w-full">
                  <Link href="/settings/users">Abrir gestión</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
      {isChatOpen ? (
        <LeenaChat isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />
      ) : (
        <LeenaChatButton onClick={() => setIsChatOpen(true)} />
      )}
    </main>
  );
}
