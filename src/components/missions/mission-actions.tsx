"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { toast } from "sonner";
import { CheckCircle2, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { confirmAttendance } from "@/lib/actions/mission-actions";

export function MissionActions({
  missionId,
  slug,
  alreadyConfirmed,
}: {
  missionId: string;
  slug: string;
  alreadyConfirmed: boolean;
}) {
  const { data: session } = useSession();
  const router = useRouter();
  const [confirmed, setConfirmed] = useState(alreadyConfirmed);
  const [pending, startTransition] = useTransition();

  function handleConfirm() {
    if (!session?.user) {
      toast.error("Connexion requise", {
        description: "Connectez-vous pour confirmer votre présence sur cette opération.",
      });
      router.push("/login");
      return;
    }
    startTransition(async () => {
      await confirmAttendance(missionId, slug);
      setConfirmed(true);
      toast.success("Présence confirmée", {
        description: "Le commandement a été notifié de votre engagement sur cette opération.",
      });
    });
  }

  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      <Button
        size="lg"
        variant={confirmed ? "outline" : "amber"}
        onClick={handleConfirm}
        disabled={confirmed || pending}
      >
        <CheckCircle2 className="h-4 w-4" />
        {confirmed ? "Présence confirmée" : "Confirmer ma présence"}
      </Button>
      <Button
        size="lg"
        variant="outline"
        onClick={() =>
          toast("Téléchargement simulé", {
            description: "Le briefing PDF serait généré ici dans une version connectée à un backend.",
          })
        }
      >
        <Download className="h-4 w-4" />
        Télécharger le briefing PDF
      </Button>
    </div>
  );
}
