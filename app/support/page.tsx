"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { LeenaChat, LeenaChatButton } from "@/components/dashboard/leena-chat";
import {
  Card,
  CardContent,
  CardHeader,
  CardDescription,
  CardTitle,
} from "@/components/ui/card";
import { LifeBuoy, MessagesSquare } from "lucide-react";
import { PageHeader } from "@/components/dashboard/page-header";

export default function SupportPage() {
  const router = useRouter();
  const [isChatOpen, setIsChatOpen] = useState(false);

  return (
    <main className="min-h-screen bg-background bg-gradient-dark-radial">
      <div className="container mx-auto px-4 py-8">
        <PageHeader
          title="Centro de ayuda"
          subtitle="Soporte"
          backHref="/dashboard"
          backLabel="Dashboard"
        />
        <p className="text-muted-foreground mt-2 max-w-2xl">
          Encuentra respuestas rápidas sobre Leena Analytics y cómo usar la
          plataforma.
        </p>

        <Card className="border-border/50 shadow-sm">
          <CardHeader>
            <CardTitle>¿Necesitas ayuda?</CardTitle>
            <CardDescription>
              En esta sección podrás encontrar recursos de soporte y contacto.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex flex-col gap-4 rounded-2xl border border-border bg-muted p-6">
              <div className="flex items-center gap-3 text-primary">
                <LifeBuoy className="h-5 w-5" />
                <span className="font-semibold">Documentación rápida</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Revisa los guías de configuración del dashboard, análisis de
                sucursales y Leena Guard.
              </p>
            </div>

            <div className="flex flex-col gap-4 rounded-2xl border border-border bg-muted p-6">
              <div className="flex items-center gap-3 text-primary">
                <MessagesSquare className="h-5 w-5" />
                <span className="font-semibold">Contacto</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Si tu equipo necesita soporte directo, envía un mensaje a través
                del chat interno de la plataforma.
              </p>
            </div>

            <div className="flex justify-between gap-3 flex-wrap">
              <Button onClick={() => router.push("/dashboard")}>
                Volver al dashboard
              </Button>
              <Button
                variant="outline"
                onClick={() => router.push("/settings")}
              >
                Ir a ajustes
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>{" "}
      {isChatOpen ? (
        <LeenaChat isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />
      ) : (
        <LeenaChatButton onClick={() => setIsChatOpen(true)} />
      )}{" "}
    </main>
  );
}
