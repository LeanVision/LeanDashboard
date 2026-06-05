"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { LeenaChat, LeenaChatButton } from "@/components/dashboard/leena-chat";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Check, ImageIcon, User } from "lucide-react";
import { PageHeader } from "@/components/dashboard/page-header";

export default function ProfilePage() {
  const router = useRouter();
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [fullName, setFullName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [avatarUrl, setAvatarUrl] = useState("");
  const [email, setEmail] = useState("");
  const [subscriptionPlan, setSubscriptionPlan] = useState("free");
  const [role, setRole] = useState("manager");
  const [isLoading, setIsLoading] = useState(true);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  const roleLabels: Record<string, string> = {
    super_admin: "Super Admin",
    admin: "Admin",
    manager: "Manager / Analista",
  };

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
        .select("full_name, company_name, avatar_url, subscription_plan, role")
        .eq("id", user.id)
        .single();

      setFullName(profile?.full_name || "");
      setCompanyName(profile?.company_name || "");
      setAvatarUrl(profile?.avatar_url || "");
      setSubscriptionPlan(profile?.subscription_plan || "free");
      setRole(profile?.role || "manager");
      setEmail(user.email || "");
      setIsLoading(false);
    };

    fetchProfile();
  }, [router]);

  const handleSave = async () => {
    setIsSaving(true);
    setStatusMessage(null);

    const supabase = createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      setStatusMessage("No se encontró el usuario autenticado.");
      setIsSaving(false);
      return;
    }

    const { error } = await supabase
      .from("user_profiles")
      .update({
        full_name: fullName,
        company_name: companyName,
        avatar_url: avatarUrl,
      })
      .eq("id", user.id);

    if (error) {
      setStatusMessage("Error al guardar los cambios. Intenta nuevamente.");
    } else {
      setStatusMessage("Perfil actualizado correctamente.");
    }

    setIsSaving(false);
  };

  return (
    <main className="min-h-screen bg-background bg-gradient-dark-radial">
      <div className="container mx-auto px-4 py-8">
        <PageHeader
          title="Mi Perfil"
          subtitle="Perfil"
          backHref="/settings"
          backLabel="Ajustes"
        />

        <Card className="border-border/50 shadow-sm">
          <CardHeader>
            <CardTitle>Datos del usuario</CardTitle>
            <CardDescription>
              La dirección de correo no puede cambiarse desde aquí.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-6">
            <div className="grid gap-3 md:grid-cols-2">
              <div className="grid gap-2">
                <Label htmlFor="fullName">Nombre completo</Label>
                <Input
                  id="fullName"
                  value={fullName}
                  onChange={(event) => setFullName(event.target.value)}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="companyName">Empresa</Label>
                <Input
                  id="companyName"
                  value={companyName}
                  onChange={(event) => setCompanyName(event.target.value)}
                />
              </div>
            </div>

            <div className="grid gap-3 md:grid-cols-2">
              <div className="grid gap-2">
                <Label htmlFor="email">Correo electrónico</Label>
                <Input id="email" value={email} readOnly />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="avatarUrl">URL de avatar</Label>
                <Input
                  id="avatarUrl"
                  value={avatarUrl}
                  onChange={(event) => setAvatarUrl(event.target.value)}
                  placeholder="https://..."
                />
              </div>
            </div>

            <div className="grid gap-3 md:grid-cols-2">
              <div className="grid gap-2">
                <Label>Plan</Label>
                <Badge className="w-fit px-3 py-1 text-sm">
                  {subscriptionPlan}
                </Badge>
              </div>
              <div className="grid gap-2">
                <Label>Rol</Label>
                <Badge className="w-fit px-3 py-1 text-sm">
                  {roleLabels[role]}
                </Badge>
              </div>
            </div>

            {statusMessage && (
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700">
                {statusMessage}
              </div>
            )}
          </CardContent>
          <CardFooter className="flex flex-col gap-3 sm:flex-row sm:justify-between">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <ImageIcon className="h-4 w-4" />
              Actualiza tu información para mejorar tu experiencia.
            </div>
            <Button onClick={handleSave} disabled={isSaving || isLoading}>
              {isSaving ? "Guardando..." : "Guardar cambios"}
            </Button>
          </CardFooter>
        </Card>
      </div>
      {isChatOpen ? (
        <LeenaChat isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />
      ) : (
        <LeenaChatButton onClick={() => setIsChatOpen(true)} />
      )}
    </main>
  );
}
