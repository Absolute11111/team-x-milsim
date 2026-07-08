export type CoverArt =
  | "ops-mountain"
  | "industrial"
  | "convoy"
  | "port"
  | "valley"
  | "urban"
  | "briefing"
  | "extraction"
  | "sabotage";

export type Role = "admin" | "commandant" | "officier" | "operateur" | "recrue";

export const ROLE_LABELS: Record<Role, string> = {
  admin: "Administrateur",
  commandant: "Commandant",
  officier: "Officier",
  operateur: "Opérateur",
  recrue: "Recrue",
};

export const ROLE_LEVEL: Record<Role, number> = {
  admin: 5,
  commandant: 4,
  officier: 3,
  operateur: 2,
  recrue: 1,
};

export type Specialty =
  | "assaut"
  | "sniper"
  | "medic"
  | "radio"
  | "support"
  | "reco"
  | "leader"
  | "breacher"
  | "pilote";

export const SPECIALTY_LABELS: Record<Specialty, string> = {
  assaut: "Assaut",
  sniper: "Tireur d'élite",
  medic: "Médecin de combat",
  radio: "Opérateur radio",
  support: "Support / MG",
  reco: "Reconnaissance",
  leader: "Chef d'escouade",
  breacher: "Breacher",
  pilote: "Pilote",
};

export type MemberStatus = "disponible" | "absent" | "en_mission";

export const STATUS_LABELS: Record<MemberStatus, string> = {
  disponible: "Disponible",
  absent: "Absent",
  en_mission: "En mission",
};

export interface Member {
  id: string;
  callsign: string;
  realNameInitials: string;
  role: Role;
  squad: string;
  specialty: Specialty;
  status: MemberStatus;
  joinedAt: string;
  missionsPlayed: number;
  hoursTrained: number;
  avatarSeed: string;
  bio?: string;
}

export type MissionStatus = "brouillon" | "planifiee" | "en_cours" | "terminee";

export const MISSION_STATUS_LABELS: Record<MissionStatus, string> = {
  brouillon: "Brouillon",
  planifiee: "Planifiée",
  en_cours: "En cours",
  terminee: "Terminée",
};

export type Difficulty = "facile" | "moyen" | "difficile" | "extreme";

export const DIFFICULTY_LABELS: Record<Difficulty, string> = {
  facile: "Facile",
  moyen: "Moyen",
  difficile: "Difficile",
  extreme: "Extrême",
};

export interface Mission {
  id: string;
  slug: string;
  name: string;
  dateTime: string;
  zone: string;
  mainObjective: string;
  secondaryObjectives: string[];
  squadsAssigned: string[];
  engagementRules: string[];
  recommendedGear: string[];
  difficulty: Difficulty;
  status: MissionStatus;
  coverArt: CoverArt;
  summary: string;
  context: string;
  commandBriefing: string;
  roles: { specialty: Specialty; assignedTo?: string }[];
  timeline: { time: string; label: string }[];
  documents: { name: string; type: string }[];
  confirmedCount: number;
  totalSlots: number;
}

export type ScenarioType =
  | "infiltration"
  | "assaut"
  | "reconnaissance"
  | "extraction"
  | "defense"
  | "convoi"
  | "hostage_rescue"
  | "sabotage";

export const SCENARIO_TYPE_LABELS: Record<ScenarioType, string> = {
  infiltration: "Infiltration",
  assaut: "Assaut",
  reconnaissance: "Reconnaissance",
  extraction: "Extraction",
  defense: "Défense",
  convoi: "Convoi",
  hostage_rescue: "Hostage Rescue",
  sabotage: "Sabotage",
};

export type ScenarioStatus = "brouillon" | "publie" | "archive";

export interface Scenario {
  id: string;
  name: string;
  type: ScenarioType;
  map: string;
  recommendedPlayers: string;
  estimatedDuration: string;
  difficulty: Difficulty;
  context: string;
  mainObjectives: string[];
  secondaryObjectives: string[];
  factions: string[];
  specialRules: string;
  recommendedGear: string;
  commandNotes: string;
  coverArt: CoverArt;
  status: ScenarioStatus;
  createdBy: string;
  createdAt: string;
}

export type EventType = "entrainement" | "mission" | "rp" | "reunion";

export const EVENT_TYPE_LABELS: Record<EventType, string> = {
  entrainement: "Entraînement",
  mission: "Mission",
  rp: "Événement RP",
  reunion: "Réunion commandement",
};

export interface OperationalEvent {
  id: string;
  title: string;
  type: EventType;
  date: string;
  time: string;
  description: string;
}
