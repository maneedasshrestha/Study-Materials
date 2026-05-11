import * as client from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import pg from "pg";
import bcrypt from "bcrypt";
import crypto from "crypto";
import "dotenv/config";

const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new client.PrismaClient({ adapter });

function generateJoinCode() {
  return crypto.randomBytes(4).toString("hex").toUpperCase();
}

function generateQR() {
  return `QR-${crypto.randomBytes(8).toString("hex").toUpperCase()}`;
}

async function main() {
  console.log("🌱 Seeding database...\n");

  // ── 1. ADMINS ──────────────────────────────────────────────
  const hashedPassword = await bcrypt.hash("admin123", 10);

  const admin1 = await prisma.admin.create({
    data: {
      email: "admin@hackorg.com",
      password: hashedPassword,
      fullname: "Shresth Admin",
      onboardingCompleted: true,
    },
  });

  const admin2 = await prisma.admin.create({
    data: {
      email: "organizer@hackorg.com",
      password: hashedPassword,
      fullname: "Riya Organizer",
      onboardingCompleted: true,
    },
  });

  console.log(`✅ Created ${2} admins (password: admin123)`);

  // ── 2. HACKATHONS + WEBSITES ───────────────────────────────
  const hackathon1Website = await prisma.website.create({
    data: {
      slug: "hacknovate-2026",
      title: "HackNovate 2026",
      description: "A 36-hour hackathon for innovation and creativity",
      status: "PUBLISHED",
      publishedAt: new Date(),
      adminId: admin1.id,
      websiteData: {
        theme: "dark",
        heroTitle: "HackNovate 2026",
        heroSubtitle: "Build. Innovate. Disrupt.",
        heroDescription:
          "Join 200+ developers for a 36-hour hackathon. Build something amazing with AI, Web3, or IoT.",
        startDate: "2026-04-15",
        endDate: "2026-04-17",
        venue: "Tech Hub Convention Center, Bangalore",
        registrationDeadline: "2026-04-10",
        prizes: [
          { place: "1st", amount: "₹50,000" },
          { place: "2nd", amount: "₹30,000" },
          { place: "3rd", amount: "₹15,000" },
        ],
        tracks: ["AI/ML", "Web3/Blockchain", "IoT/Hardware", "Open Innovation"],
        schedule: [
          { time: "9:00 AM", event: "Registration & Check-in", day: "Day 1" },
          { time: "10:00 AM", event: "Opening Ceremony", day: "Day 1" },
          { time: "11:00 AM", event: "Hacking Begins!", day: "Day 1" },
          { time: "1:00 PM", event: "Lunch", day: "Day 1" },
          { time: "7:00 PM", event: "Dinner", day: "Day 1" },
          { time: "8:00 AM", event: "Breakfast", day: "Day 2" },
          { time: "12:00 PM", event: "Hacking Ends", day: "Day 2" },
          { time: "1:00 PM", event: "Presentations", day: "Day 2" },
          { time: "4:00 PM", event: "Awards Ceremony", day: "Day 2" },
        ],
        sponsors: [
          { name: "TechCorp", tier: "Gold" },
          { name: "DevTools Inc", tier: "Silver" },
          { name: "CloudBase", tier: "Bronze" },
        ],
        faqs: [
          {
            question: "Who can participate?",
            answer: "Any college student with a valid ID can participate.",
          },
          {
            question: "Is it free?",
            answer: "Yes! HackNovate is completely free to attend.",
          },
          {
            question: "Do I need a team?",
            answer: "Teams of 2-4 are required. We can help you find teammates!",
          },
        ],
      },
    },
  });

  const hackathon1 = await prisma.hackathon.create({
    data: {
      name: "HackNovate 2026",
      description: "A 36-hour hackathon for innovation and creativity",
      joinCode: generateJoinCode(),
      websiteId: hackathon1Website.id,
    },
  });

  const hackathon2Website = await prisma.website.create({
    data: {
      slug: "codestorm-spring",
      title: "CodeStorm Spring 2026",
      description: "48-hour open source contribution sprint",
      status: "DRAFT",
      adminId: admin2.id,
      websiteData: {
        theme: "light",
        heroTitle: "CodeStorm Spring 2026",
        heroSubtitle: "Code for the Community",
        heroDescription:
          "A 48-hour open source contribution sprint. Pick a project, make an impact.",
        startDate: "2026-05-10",
        endDate: "2026-05-12",
        venue: "Online",
        registrationDeadline: "2026-05-05",
        tracks: ["Frontend", "Backend", "DevOps", "Documentation"],
      },
    },
  });

  const hackathon2 = await prisma.hackathon.create({
    data: {
      name: "CodeStorm Spring 2026",
      description: "48-hour open source contribution sprint",
      joinCode: generateJoinCode(),
      websiteId: hackathon2Website.id,
    },
  });

  console.log(`✅ Created ${2} hackathons with websites`);

  // ── 3. ADMIN-HACKATHON MEMBERSHIPS ─────────────────────────
  await prisma.adminHackathon.createMany({
    data: [
      { adminId: admin1.id, hackathonId: hackathon1.id, role: "OWNER" },
      { adminId: admin2.id, hackathonId: hackathon1.id, role: "MEMBER" },
      { adminId: admin2.id, hackathonId: hackathon2.id, role: "OWNER" },
    ],
  });

  console.log(`✅ Created admin-hackathon memberships`);

  // ── 4. USERS (participants) ────────────────────────────────
  const usersData = [
    { email: "alice@example.com", name: "Alice Johnson", githubId: "gh_alice01", githubUsername: "alicecodes" },
    { email: "bob@example.com", name: "Bob Kumar", githubId: "gh_bob02", githubUsername: "bobbuilds" },
    { email: "charlie@example.com", name: "Charlie Dev", githubId: "gh_charlie03", githubUsername: "charliedev" },
    { email: "diana@example.com", name: "Diana Singh", githubId: "gh_diana04", githubUsername: "dianatech" },
    { email: "eve@example.com", name: "Eve Patel", githubId: "gh_eve05", githubUsername: "evecodes" },
    { email: "frank@example.com", name: "Frank Li", githubId: "gh_frank06", githubUsername: "frankdev" },
    { email: "grace@example.com", name: "Grace Sharma", githubId: "gh_grace07", githubUsername: "gracebuilds" },
    { email: "henry@example.com", name: "Henry Rao", githubId: "gh_henry08", githubUsername: "henrytech" },
    { email: "iris@example.com", name: "Iris Gupta", githubId: "gh_iris09", githubUsername: "iriscodes" },
    { email: "jack@example.com", name: "Jack Nair", githubId: "gh_jack10", githubUsername: "jackbuilds" },
    { email: "kate@example.com", name: "Kate Verma", githubId: "gh_kate11", githubUsername: "katedev" },
    { email: "leo@example.com", name: "Leo Thomas", githubId: "gh_leo12", githubUsername: "leotech" },
  ];

  const users = [];
  for (const u of usersData) {
    const user = await prisma.user.create({ data: u });
    users.push(user);
  }

  console.log(`✅ Created ${users.length} users`);

  // ── 5. REGISTRATIONS ───────────────────────────────────────
  // Hackathon 1: 10 registrations (7 approved, 2 pending, 1 rejected)
  const registrations = [];
  const statuses = [
    "APPROVED", "APPROVED", "APPROVED", "APPROVED", "APPROVED", "APPROVED", "APPROVED",
    "PENDING", "PENDING", "REJECTED",
  ];

  for (let i = 0; i < 10; i++) {
    const status = statuses[i];
    const reg = await prisma.registration.create({
      data: {
        userId: users[i].id,
        hackathonId: hackathon1.id,
        websiteId: hackathon1Website.id,
        status,
        qrIdentifier: status === "APPROVED" ? generateQR() : null,
      },
    });
    registrations.push(reg);
  }

  // Hackathon 2: 4 registrations (all pending — it's still draft)
  for (let i = 3; i < 7; i++) {
    await prisma.registration.create({
      data: {
        userId: users[i].id,
        hackathonId: hackathon2.id,
        websiteId: hackathon2Website.id,
        status: "PENDING",
      },
    });
  }

  console.log(`✅ Created 14 registrations`);

  // ── 6. MENTORS ─────────────────────────────────────────────
  const mentorsData = [
    {
      name: "Dr. Ananya Mehta",
      email: "ananya@mentor.com",
      title: "Senior ML Engineer at Google",
      bio: "10+ years in machine learning and computer vision. Published 20+ papers in top-tier conferences.",
      expertise: ["AI/ML", "Computer Vision", "Python"],
      linkedin: "https://linkedin.com/in/ananya-mehta",
      github: "ananyamehta",
      hackathonId: hackathon1.id,
      websiteId: hackathon1Website.id,
    },
    {
      name: "Rohan Desai",
      email: "rohan@mentor.com",
      title: "Blockchain Lead at Polygon",
      bio: "Building decentralized systems since 2018. Core contributor to multiple DeFi protocols.",
      expertise: ["Web3", "Blockchain", "Solidity", "Smart Contracts"],
      linkedin: "https://linkedin.com/in/rohan-desai",
      github: "rohandesai",
      hackathonId: hackathon1.id,
      websiteId: hackathon1Website.id,
    },
    {
      name: "Priya Iyer",
      email: "priya@mentor.com",
      title: "Staff Engineer at Vercel",
      bio: "Full-stack developer focused on performance and DX. Next.js core team member.",
      expertise: ["React", "Next.js", "TypeScript", "Web Performance"],
      linkedin: "https://linkedin.com/in/priya-iyer",
      github: "priyaiyer",
      hackathonId: hackathon1.id,
      websiteId: hackathon1Website.id,
    },
    {
      name: "Vikram Joshi",
      email: "vikram@mentor.com",
      title: "IoT Architect at Bosch",
      bio: "Hardware-software integration specialist. Built IoT systems deployed across 15 countries.",
      expertise: ["IoT", "Embedded Systems", "Arduino", "Raspberry Pi"],
      linkedin: "https://linkedin.com/in/vikram-joshi",
      github: "vikramjoshi",
      hackathonId: hackathon1.id,
      websiteId: hackathon1Website.id,
    },
  ];

  for (const m of mentorsData) {
    await prisma.mentor.create({ data: m });
  }

  console.log(`✅ Created ${mentorsData.length} mentors`);

  // ── 7. ENTITLEMENTS ────────────────────────────────────────
  const entitlements = [];
  const entitlementNames = [
    { name: "Breakfast Day 1", description: "Breakfast served at 8 AM on Day 1" },
    { name: "Lunch Day 1", description: "Lunch served at 1 PM on Day 1" },
    { name: "Dinner Day 1", description: "Dinner served at 7 PM on Day 1" },
    { name: "Breakfast Day 2", description: "Breakfast served at 8 AM on Day 2" },
    { name: "Swag Kit", description: "T-shirt, stickers, and notebook" },
    { name: "Certificate", description: "Participation certificate" },
  ];

  for (const e of entitlementNames) {
    const ent = await prisma.entitlement.create({
      data: { ...e, websiteId: hackathon1Website.id },
    });
    entitlements.push(ent);
  }

  console.log(`✅ Created ${entitlements.length} entitlements`);

  // ── 8. ENTITLEMENT CLAIMS (some participants claimed meals) ─
  const approvedRegs = registrations.filter((r) => r.qrIdentifier);
  let claimCount = 0;

  // First 5 approved participants claimed Breakfast Day 1
  for (let i = 0; i < 5 && i < approvedRegs.length; i++) {
    await prisma.participantEntitlement.create({
      data: {
        registrationId: approvedRegs[i].id,
        entitlementId: entitlements[0].id, // Breakfast Day 1
        claimedBy: admin1.id,
      },
    });
    claimCount++;
  }

  // First 4 approved participants claimed Lunch Day 1
  for (let i = 0; i < 4 && i < approvedRegs.length; i++) {
    await prisma.participantEntitlement.create({
      data: {
        registrationId: approvedRegs[i].id,
        entitlementId: entitlements[1].id, // Lunch Day 1
        claimedBy: admin1.id,
      },
    });
    claimCount++;
  }

  // First 3 claimed Swag Kit
  for (let i = 0; i < 3 && i < approvedRegs.length; i++) {
    await prisma.participantEntitlement.create({
      data: {
        registrationId: approvedRegs[i].id,
        entitlementId: entitlements[4].id, // Swag Kit
        claimedBy: admin1.id,
      },
    });
    claimCount++;
  }

  console.log(`✅ Created ${claimCount} entitlement claims`);

  // ── 9. PROJECTS ────────────────────────────────────────────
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

  console.log(`✅ Created ${projectsData.length} projects`);

  // ── SUMMARY ────────────────────────────────────────────────
  console.log("\n🎉 Seed complete! Here's what was created:");
  console.log("─".repeat(45));
  console.log(`  Admins:          2  (login: admin@hackorg.com / admin123)`);
  console.log(`  Hackathons:      2  (HackNovate 2026 + CodeStorm Spring)`);
  console.log(`  Websites:        2  (1 published, 1 draft)`);
  console.log(`  Users:           ${users.length}`);
  console.log(`  Registrations:   14 (7 approved, 4 pending, 1 rejected + 4 pending)`);
  console.log(`  Mentors:         ${mentorsData.length}`);
  console.log(`  Entitlements:    ${entitlements.length}`);
  console.log(`  Claims:          ${claimCount}`);
  console.log(`  Projects:        ${projectsData.length} (3 submitted, 1 draft)`);
  console.log("─".repeat(45));
  console.log(`\n  Hackathon 1 join code: ${hackathon1.joinCode}`);
  console.log(`  Hackathon 2 join code: ${hackathon2.joinCode}`);
  console.log(`  Published site: /hacknovate-2026`);
}

main()
  .catch((e) => {
    console.error("❌ Seed failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
    await pool.end();
  });
