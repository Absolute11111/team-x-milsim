import { Badge } from "@/components/ui/badge";
import {
  Difficulty,
  DIFFICULTY_LABELS,
  MemberStatus,
  MISSION_STATUS_LABELS,
  MissionStatus,
  STATUS_LABELS,
} from "@/lib/types";

export function MissionStatusBadge({ status }: { status: MissionStatus }) {
  const variant =
    status === "en_cours"
      ? "amber"
      : status === "planifiee"
      ? "default"
      : status === "terminee"
      ? "success"
      : "muted";
  return <Badge variant={variant}>{MISSION_STATUS_LABELS[status]}</Badge>;
}

export function DifficultyBadge({ difficulty }: { difficulty: Difficulty }) {
  const variant =
    difficulty === "extreme"
      ? "destructive"
      : difficulty === "difficile"
      ? "amber"
      : difficulty === "moyen"
      ? "default"
      : "muted";
  return <Badge variant={variant}>{DIFFICULTY_LABELS[difficulty]}</Badge>;
}

export function MemberStatusBadge({ status }: { status: MemberStatus }) {
  const variant =
    status === "disponible" ? "success" : status === "en_mission" ? "amber" : "muted";
  return (
    <Badge variant={variant}>
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          status === "disponible"
            ? "bg-emerald-400"
            : status === "en_mission"
            ? "bg-amber animate-pulse-glow"
            : "bg-white/30"
        }`}
      />
      {STATUS_LABELS[status]}
    </Badge>
  );
}
