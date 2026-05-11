import * as client from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import pg from "pg";
import "dotenv/config";

const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new client.PrismaClient({ adapter });

async function main() {
  console.log("🌱 Seeding projects...\n");

  // Get existing data references
  const hackathon1 = await prisma.hackathon.findFirst({ where: { name: "HackNovate 2026" } });
  const registrations = await prisma.registration.findMany({
    where: { hackathonId: hackathon1.id },
    orderBy: { id: "asc" },
  });

  const projectsData = [
    {
      name: "MediScan AI",
      description:
        "An AI-powered medical image analysis tool that detects anomalies in X-rays and MRIs with 94% accuracy using a fine-tuned vision transformer.",
      repoUrl: "https://github.com/alicecodes/mediscan-ai",
      demoUrl: "https://mediscan-ai.vercel.app",
      teamName: "Neural Ninjas",
      teamMembers: ["Alice Johnson", "Bob Kumar", "Charlie Dev"],
      teamLeaderEmail: "alice@example.com",
      hackathonId: hackathon1.id,
      registrationId: registrations[0].id,
      status: "SUBMITTED",
    },
    {
      name: "ChainVote",
      description:
        "A decentralized voting platform built on Polygon. Transparent, tamper-proof elections with zero-knowledge proof voter privacy.",
      repoUrl: "https://github.com/dianatech/chainvote",
      demoUrl: "https://chainvote.xyz",
      teamName: "Block Builders",
      teamMembers: ["Diana Singh", "Eve Patel"],
      teamLeaderEmail: "diana@example.com",
      hackathonId: hackathon1.id,
      registrationId: registrations[3].id,
      status: "SUBMITTED",
    },
    {
      name: "SmartPot",
      description:
        "IoT-enabled smart flowerpot that monitors soil moisture, sunlight, and temperature. Auto-waters plants and sends alerts via Telegram.",
      repoUrl: "https://github.com/frankdev/smartpot",
      teamName: "Green Bytes",
      teamMembers: ["Frank Li", "Grace Sharma", "Henry Rao"],
      teamLeaderEmail: "frank@example.com",
      hackathonId: hackathon1.id,
      registrationId: registrations[5].id,
      status: "SUBMITTED",
    },
    {
      name: "StudyBuddy",
      description:
        "An AI study companion that generates flashcards, quizzes, and summaries from lecture PDFs and YouTube videos.",
      repoUrl: "https://github.com/bobbuilds/studybuddy",
      teamName: "Ctrl+Learn",
      teamMembers: ["Bob Kumar", "Iris Gupta"],
      teamLeaderEmail: "bob@example.com",
      hackathonId: hackathon1.id,
      registrationId: registrations[1].id,
      status: "DRAFT",
    },
  ];

  for (const p of projectsData) {
    await prisma.project.create({ data: p });
  }

  console.log(`✅ Created ${projectsData.length} projects (3 submitted, 1 draft)`);
}

main()
  .catch((e) => {
    console.error("❌ Failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
    await pool.end();
  });
