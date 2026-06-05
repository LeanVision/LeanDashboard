"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { LeenaChat, LeenaChatButton } from "@/components/dashboard/leena-chat";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardDescription,
  CardTitle,
} from "@/components/ui/card";
import { Shield, UserPlus } from "lucide-react";
import { useRouter } from "next/navigation";
import { PageHeader } from "@/components/dashboard/page-header";

export default function SettingsUsersPage() {
  const router = useRouter();
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [role, setRole] = useState("manager");
  const [isLoading, setIsLoading] = useState(true);
  const [isAllowed, setIsAllowed] = useState(false);

  useEffect(() => {
    const fetchProfile = async () => {
      const supabase = createClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        router.push("/auth/login");
        return;
      }

      const { data: profile } = await supabase
        .from("user_profiles")
        .select("role")
        .eq("id", user.id)
        .single();

      const currentRole = profile?.role || "manager";
      setRole(currentRole);
      setIsAllowed(currentRole === "admin" || currentRole === "super_admin");
      setIsLoading(false);
    };

    fetchProfile();
  }, [router]);

  if (isLoading) {
    return (
      <main className="min-h-screen bg-background bg-gradient-dark-radial">
        <div className="container mx-auto px-4 py-12 text-center text-muted-foreground">
          Cargando configuración de administración...
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-background bg-gradient-dark-radial">
      <div className="container mx-auto px-4 py-8">
        <PageHeader
          title="Gestión de Usuarios"
          subtitle="Administración"
          backHref="/settings"
          backLabel="Ajustes"
        />

        {isAllowed ? (
          <Card className="border-border/50 shadow-sm">
            <CardHeader>
              <CardTitle>Acceso para administradores</CardTitle>
              <CardDescription>
                Este panel está reservado para usuarios con rol Admin o Super
                Admin.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3 rounded-2xl bg-muted p-4">
                <Shield className="h-5 w-5 text-primary" />
                <p className="text-sm leading-6 text-muted-foreground">
                  En el MVP, esta página muestra el acceso de administración. En
                  la versión siguiente podrás agregar y editar usuarios, asignar
                  roles y monitorear actividad.
                </p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-border p-4">
                  <p className="text-sm font-semibold">Rol actual</p>
                  <p className="text-muted-foreground">{role}</p>
                </div>
                <div className="rounded-2xl border border-border p-4">
                  <div className="flex items-center gap-2">
                    <UserPlus className="h-4 w-4 text-primary" />
                    <p className="text-sm font-semibold">Función</p>
                  </div>
                  <p className="text-muted-foreground mt-2">
                    Validar permisos y gestionar accesos de los equipos.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        ) : (
          <Card className="border-border/50 shadow-sm">
            <CardHeader>
              <CardTitle>Acceso restringido</CardTitle>
              <CardDescription>
                Necesitas un rol Admin o Super Admin para ver esta sección.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                Si crees que deberías tener acceso, contacta al administrador de
                tu plataforma.
              </p>
              <Button onClick={() => router.push("/dashboard")}>
                Volver al Dashboard
              </Button>
            </CardContent>
          </Card>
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
