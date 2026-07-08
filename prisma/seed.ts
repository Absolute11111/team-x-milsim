import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import { MEMBERS, MISSIONS, SCENARIOS, EVENTS } from "../src/lib/mock-data";

const prisma = new PrismaClient();

const DEMO_PASSWORD = "teamx2026";

async function main() {
  console.log("Seeding database...");
  const passwordHash = await bcrypt.hash(DEMO_PASSWORD, 10);

  await prisma.missionConfirmation.deleteMany();
  await prisma.scenario.deleteMany();
  await prisma.mission.deleteMany();
  await prisma.operationalEvent.deleteMany();
  await prisma.user.deleteMany();

  const MEMORABLE_EMAILS: Record<string, string> = {
    "VIPER-1": "commandant@teamx.mil",
    "ROOKIE-7": "recrue@teamx.mil",
  };

  for (const member of MEMBERS) {
    const email =
      MEMORABLE_EMAILS[member.callsign] ??
      `${member.callsign.toLowerCase().replace(/[^a-z0-9]/g, "")}@teamx.mil`;
    await prisma.user.create({
      data: {
        callsign: member.callsign,
        email,
        passwordHash,
        role: member.role,
        squad: member.squad,
        specialty: member.specialty,
        status: member.status,
        missionsPlayed: member.missionsPlayed,
        hoursTrained: member.hoursTrained,
        bio: member.bio,
      },
    });
  }
  console.log(`Created ${MEMBERS.length} users (demo password: ${DEMO_PASSWORD})`);

  for (const mission of MISSIONS) {
    const created = await prisma.mission.create({
      data: {
        slug: mission.slug,
        name: mission.name,
        dateTime: new Date(mission.dateTime),
        zone: mission.zone,
        mainObjective: mission.mainObjective,
        secondaryObjectives: mission.secondaryObjectives,
        squadsAssigned: mission.squadsAssigned,
        engagementRules: mission.engagementRules,
        recommendedGear: mission.recommendedGear,
        difficulty: mission.difficulty,
        status: mission.status,
        coverArt: mission.coverArt,
        summary: mission.summary,
        context: mission.context,
        commandBriefing: mission.commandBriefing,
        roles: mission.roles,
        timeline: mission.timeline,
        documents: mission.documents,
        totalSlots: mission.totalSlots,
      },
    });

    const assignedCallsigns = mission.roles
      .map((r) => r.assignedTo)
      .filter((c): c is string => !!c);

    for (const callsign of assignedCallsigns) {
      const user = await prisma.user.findUnique({ where: { callsign } });
      if (user) {
        await prisma.missionConfirmation.create({
          data: { userId: user.id, missionId: created.id },
        });
      }
    }
  }
  console.log(`Created ${MISSIONS.length} missions`);

  for (const scenario of SCENARIOS) {
    const author = await prisma.user.findUnique({ where: { callsign: scenario.createdBy } });
    await prisma.scenario.create({
      data: {
        name: scenario.name,
        type: scenario.type,
        map: scenario.map,
        recommendedPlayers: scenario.recommendedPlayers,
        estimatedDuration: scenario.estimatedDuration,
        difficulty: scenario.difficulty,
        context: scenario.context,
        mainObjectives: scenario.mainObjectives,
        secondaryObjectives: scenario.secondaryObjectives,
        factions: scenario.factions,
        specialRules: scenario.specialRules,
        recommendedGear: scenario.recommendedGear,
        commandNotes: scenario.commandNotes,
        coverArt: scenario.coverArt,
        status: scenario.status,
        createdByCallsign: scenario.createdBy,
        createdById: author?.id,
      },
    });
  }
  console.log(`Created ${SCENARIOS.length} scenarios`);

  for (const event of EVENTS) {
    await prisma.operationalEvent.create({
      data: {
        title: event.title,
        type: event.type,
        date: new Date(event.date),
        time: event.time,
        description: event.description,
      },
    });
  }
  console.log(`Created ${EVENTS.length} events`);

  console.log("Seed complete.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
