import type { Mission as PrismaMission, Scenario as PrismaScenario, User as PrismaUser } from "@prisma/client";
import { CoverArt, Member, Mission, Scenario, Specialty } from "@/lib/types";

type MissionRole = { specialty: Specialty; assignedTo?: string };
type TimelineItem = { time: string; label: string };
type DocumentItem = { name: string; type: string };

export function toMission(m: PrismaMission & { confirmations: { userId: string }[] }): Mission {
  return {
    id: m.id,
    slug: m.slug,
    name: m.name,
    dateTime: m.dateTime.toISOString(),
    zone: m.zone,
    mainObjective: m.mainObjective,
    secondaryObjectives: m.secondaryObjectives,
    squadsAssigned: m.squadsAssigned,
    engagementRules: m.engagementRules,
    recommendedGear: m.recommendedGear,
    difficulty: m.difficulty,
    status: m.status,
    coverArt: m.coverArt as CoverArt,
    summary: m.summary,
    context: m.context,
    commandBriefing: m.commandBriefing,
    roles: m.roles as unknown as MissionRole[],
    timeline: m.timeline as unknown as TimelineItem[],
    documents: m.documents as unknown as DocumentItem[],
    confirmedCount: m.confirmations.length,
    totalSlots: m.totalSlots,
  };
}

export function toMember(u: PrismaUser): Member {
  return {
    id: u.id,
    callsign: u.callsign,
    realNameInitials: "",
    role: u.role,
    squad: u.squad,
    specialty: u.specialty,
    status: u.status,
    joinedAt: u.createdAt.toISOString().slice(0, 10),
    missionsPlayed: u.missionsPlayed,
    hoursTrained: u.hoursTrained,
    avatarSeed: u.id,
    bio: u.bio ?? undefined,
  };
}

export function toScenario(s: PrismaScenario): Scenario {
  return {
    id: s.id,
    name: s.name,
    type: s.type,
    map: s.map,
    recommendedPlayers: s.recommendedPlayers,
    estimatedDuration: s.estimatedDuration,
    difficulty: s.difficulty,
    context: s.context,
    mainObjectives: s.mainObjectives,
    secondaryObjectives: s.secondaryObjectives,
    factions: s.factions,
    specialRules: s.specialRules,
    recommendedGear: s.recommendedGear,
    commandNotes: s.commandNotes,
    coverArt: s.coverArt as CoverArt,
    status: s.status,
    createdBy: s.createdByCallsign,
    createdAt: s.createdAt.toISOString().slice(0, 10),
  };
}
