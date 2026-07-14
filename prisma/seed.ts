import { PrismaClient } from "@prisma/client"
import bcrypt from "bcryptjs"

const prisma = new PrismaClient()

async function main() {
  // Runs on every deploy (see package.json's build script), so make it a
  // no-op after the first successful seed instead of erroring on unique
  // constraints or duplicating demo data.
  const existingUserCount = await prisma.user.count()
  if (existingUserCount > 0) {
    console.log("Database already seeded, skipping.")
    return
  }

  const passwordHash = await bcrypt.hash("password123", 10)

  const atos = await prisma.academy.create({
    data: {
      slug: "atos-austin",
      name: "Atos Austin",
      logoUrl: "/placeholder-logo.png",
      coverUrl: "/placeholder.jpg",
      city: "Austin",
      state: "TX",
      address: "1200 S Lamar Blvd, Austin, TX",
      phone: "(512) 555-0142",
      website: "https://atosaustin.example.com",
      email: "info@atosaustin.example.com",
      headInstructor: "Andre Galvao",
      instructorBio: "Multiple-time ADCC and IBJJF World Champion. Atos HQ affiliate.",
      instructorBelt: "black",
      certifications: ["IBJJF Certified Black Belt", "Atos Affiliate Program"],
      verified: true,
      rating: 4.9,
    },
  })

  const tenthPlanet = await prisma.academy.create({
    data: {
      slug: "10th-planet-round-rock",
      name: "10th Planet Round Rock",
      logoUrl: "/placeholder-logo.png",
      coverUrl: "/placeholder.jpg",
      city: "Round Rock",
      state: "TX",
      address: "455 Sunrise Rd, Round Rock, TX",
      phone: "(512) 555-0198",
      website: "https://10prr.example.com",
      email: "info@10prr.example.com",
      headInstructor: "Sam Reeves",
      instructorBio: "No-gi specialist, leg lock system black belt under Eddie Bravo lineage.",
      instructorBelt: "black",
      certifications: ["10th Planet Black Belt"],
      verified: true,
      rating: 4.7,
    },
  })

  const gracieBarra = await prisma.academy.create({
    data: {
      slug: "gracie-barra-san-marcos",
      name: "Gracie Barra San Marcos",
      logoUrl: "/placeholder-logo.png",
      coverUrl: "/placeholder.jpg",
      city: "San Marcos",
      state: "TX",
      address: "802 N LBJ Dr, San Marcos, TX",
      phone: "(512) 555-0176",
      website: "https://gbsanmarcos.example.com",
      email: "info@gbsanmarcos.example.com",
      headInstructor: "Ana Delgado",
      instructorBio: "3x Pan Am medalist, Gracie Barra black belt, youth program director.",
      instructorBelt: "black",
      certifications: ["Gracie Barra Certified Instructor", "Kids BJJ Certified"],
      verified: true,
      rating: 4.8,
    },
  })

  const randy = await prisma.user.create({
    data: {
      email: "randy@example.com",
      username: "randy_c",
      passwordHash,
      fullName: "Randy Campbell",
      tier: "free",
      city: "Austin",
      state: "TX",
      belt: "purple",
      stripes: 2,
      giPreference: "both",
      weightClass: "middle",
      yearsTraining: 4,
      academyId: atos.id,
      instructor: "Andre Galvao",
      bio: "Purple belt grinding it out at Atos Austin. Love a good leg lock scramble.",
      verifiedAthlete: true,
    },
  })

  const maria = await prisma.user.create({
    data: {
      email: "maria@example.com",
      username: "mfrancis_bjj",
      passwordHash,
      fullName: "Maria Francis",
      tier: "paid",
      city: "Austin",
      state: "TX",
      belt: "brown",
      stripes: 1,
      giPreference: "gi",
      weightClass: "light-feather",
      yearsTraining: 7,
      academyId: atos.id,
      instructor: "Andre Galvao",
      bio: "Competitor. IBJJF no-gi worlds bronze 2024.",
      verifiedAthlete: true,
    },
  })

  const kyle = await prisma.user.create({
    data: {
      email: "kyle@example.com",
      username: "kyle_rolls",
      passwordHash,
      fullName: "Kyle Watanabe",
      tier: "free",
      city: "Round Rock",
      state: "TX",
      belt: "blue",
      stripes: 3,
      giPreference: "no-gi",
      weightClass: "heavy",
      yearsTraining: 2,
      academyId: tenthPlanet.id,
      instructor: "Sam Reeves",
      bio: "Here for the leg locks and the community.",
    },
  })

  const ana = await prisma.user.create({
    data: {
      email: "ana@example.com",
      username: "coach_delgado",
      passwordHash,
      fullName: "Ana Delgado",
      tier: "paid",
      city: "San Marcos",
      state: "TX",
      belt: "black",
      stripes: 2,
      giPreference: "both",
      weightClass: "feather",
      yearsTraining: 15,
      academyId: gracieBarra.id,
      instructor: "Carlos Gracie Jr. lineage",
      bio: "Head instructor. 3x Pan Am medalist. Building the next generation.",
      verifiedAthlete: true,
    },
  })

  const jordan = await prisma.user.create({
    data: {
      email: "jordan@example.com",
      username: "jt_whitebelt",
      passwordHash,
      fullName: "Jordan Tran",
      tier: "free",
      city: "Austin",
      state: "TX",
      belt: "white",
      stripes: 4,
      giPreference: "gi",
      weightClass: "light",
      yearsTraining: 1,
      academyId: tenthPlanet.id,
      instructor: "Sam Reeves",
      bio: "New to the grind, three stripes and counting.",
    },
  })

  const today = new Date()
  function daysFromNow(n: number) {
    const d = new Date(today)
    d.setDate(d.getDate() + n)
    return d
  }

  const om1 = await prisma.openMat.create({
    data: {
      title: "Saturday Gi Open Mat",
      academyId: atos.id,
      city: "Austin",
      state: "TX",
      address: "1200 S Lamar Blvd, Austin, TX",
      lat: 30.2565,
      lng: -97.7719,
      date: daysFromNow(4),
      startTime: "10:00",
      endTime: "12:00",
      giType: "gi",
      cost: "free",
      skillLevel: "all-levels",
      description: "Open mat for all belts. Bring a gi, coffee provided.",
      capacity: 60,
    },
  })

  const om2 = await prisma.openMat.create({
    data: {
      title: "No-Gi Leg Lock Lab",
      academyId: tenthPlanet.id,
      city: "Round Rock",
      state: "TX",
      address: "455 Sunrise Rd, Round Rock, TX",
      lat: 30.5083,
      lng: -97.6789,
      date: daysFromNow(5),
      startTime: "14:00",
      endTime: "16:00",
      giType: "no-gi",
      cost: "paid",
      price: 15,
      skillLevel: "advanced",
      description: "Advanced leg lock focused rolling session. Blue belt and up recommended.",
      capacity: 30,
    },
  })

  const om3 = await prisma.openMat.create({
    data: {
      title: "Sunday Mixed Open Mat",
      academyId: gracieBarra.id,
      city: "San Marcos",
      state: "TX",
      address: "802 N LBJ Dr, San Marcos, TX",
      lat: 29.8833,
      lng: -97.9414,
      date: daysFromNow(6),
      startTime: "09:00",
      endTime: "11:30",
      giType: "mixed",
      cost: "free",
      skillLevel: "beginner-friendly",
      description: "Family-friendly open mat, gi and no-gi both welcome.",
      capacity: 80,
    },
  })

  const om4 = await prisma.openMat.create({
    data: {
      title: "Competition Team Rounds",
      academyId: atos.id,
      city: "Austin",
      state: "TX",
      address: "1200 S Lamar Blvd, Austin, TX",
      lat: 30.2565,
      lng: -97.7719,
      date: daysFromNow(8),
      startTime: "18:30",
      endTime: "20:00",
      giType: "no-gi",
      cost: "paid",
      price: 20,
      skillLevel: "competition-team",
      description: "Hard rounds for active competitors prepping for Pans. Purple belt+ only.",
      capacity: 24,
    },
  })

  await prisma.openMatRSVP.createMany({
    data: [
      { openMatId: om1.id, userId: randy.id },
      { openMatId: om1.id, userId: maria.id },
      { openMatId: om3.id, userId: jordan.id },
      { openMatId: om4.id, userId: maria.id },
    ],
  })

  const c1 = await prisma.challenge.create({
    data: {
      type: "match",
      status: "pending",
      fromUserId: kyle.id,
      toUserId: randy.id,
      message: "Been wanting a rematch since last month. Up for it at the Saturday open mat?",
      proposedOpenMatId: om1.id,
      proposedDate: daysFromNow(4),
    },
  })

  await prisma.challenge.create({
    data: {
      type: "training",
      status: "accepted",
      fromUserId: randy.id,
      toUserId: maria.id,
      message: "Want to work some guard passing before the Sunday open mat?",
      proposedOpenMatId: om3.id,
      proposedDate: daysFromNow(6),
    },
  })

  const c3 = await prisma.challenge.create({
    data: {
      type: "open-mat",
      status: "completed",
      fromUserId: jordan.id,
      toUserId: randy.id,
      message: "Would love to roll with a purple belt to learn, meet up at the no-gi lab?",
      proposedOpenMatId: om2.id,
      proposedDate: daysFromNow(-9),
    },
  })

  await prisma.match.create({
    data: {
      challengeId: c3.id,
      userId: randy.id,
      opponentId: jordan.id,
      date: daysFromNow(-9),
      location: "10th Planet Round Rock",
      hostAcademyId: tenthPlanet.id,
      matchType: "open-mat",
      giType: "no-gi",
      durationMinutes: 6,
      result: "win",
      method: "Submission - Rear Naked Choke",
      notes: "Good scramble early, caught the back on a failed berimbolo attempt.",
      verificationStatus: "verified",
      verifiedAt: new Date(),
    },
  })

  await prisma.match.create({
    data: {
      userId: randy.id,
      opponentId: kyle.id,
      date: daysFromNow(-23),
      location: "Atos Austin",
      hostAcademyId: atos.id,
      matchType: "match",
      giType: "gi",
      durationMinutes: 8,
      result: "loss",
      method: "Points - 6 to 4",
      notes: "Got caught out of position after a failed sweep, lost on points.",
      verificationStatus: "verified",
      verifiedAt: new Date(),
    },
  })

  await prisma.match.create({
    data: {
      userId: randy.id,
      opponentId: maria.id,
      date: daysFromNow(-34),
      location: "Atos Austin",
      hostAcademyId: atos.id,
      matchType: "training",
      giType: "gi",
      durationMinutes: 10,
      result: "loss",
      method: "Submission - Triangle",
      notes: "Learned a lot about my guard passing weaknesses.",
      verificationStatus: "verified",
      verifiedAt: new Date(),
    },
  })

  // Give the seeded users a broader match history so stats/leaderboard look real.
  await prisma.match.createMany({
    data: [
      { userId: maria.id, opponentId: ana.id, date: daysFromNow(-3), location: "Atos Austin", hostAcademyId: atos.id, matchType: "match", giType: "gi", result: "win", method: "Points", verificationStatus: "verified", verifiedAt: new Date() },
      { userId: maria.id, opponentId: kyle.id, date: daysFromNow(-15), location: "Atos Austin", hostAcademyId: atos.id, matchType: "match", giType: "no-gi", result: "win", method: "Submission - Armbar", verificationStatus: "verified", verifiedAt: new Date() },
      { userId: ana.id, opponentId: maria.id, date: daysFromNow(-3), location: "Atos Austin", hostAcademyId: atos.id, matchType: "match", giType: "gi", result: "loss", method: "Points", verificationStatus: "verified", verifiedAt: new Date() },
      { userId: ana.id, opponentId: kyle.id, date: daysFromNow(-40), location: "Gracie Barra San Marcos", hostAcademyId: gracieBarra.id, matchType: "match", giType: "gi", result: "win", method: "Submission - Kimura", verificationStatus: "verified", verifiedAt: new Date() },
      { userId: kyle.id, opponentId: jordan.id, date: daysFromNow(-12), location: "10th Planet Round Rock", hostAcademyId: tenthPlanet.id, matchType: "match", giType: "no-gi", result: "win", method: "Submission - Heel Hook", verificationStatus: "verified", verifiedAt: new Date() },
      { userId: jordan.id, opponentId: kyle.id, date: daysFromNow(-12), location: "10th Planet Round Rock", hostAcademyId: tenthPlanet.id, matchType: "match", giType: "no-gi", result: "loss", method: "Submission - Heel Hook", verificationStatus: "verified", verifiedAt: new Date() },
    ],
  })

  await prisma.feedPost.create({
    data: {
      authorId: maria.id,
      type: "competition-result",
      content: "Took gold at the Austin Open today! De la Riva sweep to armbar in the final. Grateful for my training partners.",
      imageUrl: "/placeholder.jpg",
      academyName: "Atos Austin",
    },
  })

  await prisma.feedPost.create({
    data: {
      authorId: ana.id,
      type: "open-mat-recap",
      content: "Great turnout at Sunday's open mat, 50+ people on the mats. Same time next week, all levels welcome.",
      imageUrl: "/placeholder.jpg",
      academyName: "Gracie Barra San Marcos",
    },
  })

  await prisma.feedPost.create({
    data: {
      authorId: kyle.id,
      type: "training-update",
      content: "Finally hit the inverted heel hook I've been drilling for weeks. Small wins.",
      academyName: "10th Planet Round Rock",
    },
  })

  await prisma.feedPost.create({
    data: {
      authorId: jordan.id,
      type: "training-update",
      content: "Third stripe on my white belt tonight! Six months in and finally feel like I belong on the mats.",
      imageUrl: "/placeholder.jpg",
      academyName: "10th Planet Round Rock",
    },
  })

  await prisma.follow.createMany({
    data: [
      { followerId: randy.id, followingId: maria.id },
      { followerId: kyle.id, followingId: randy.id },
      { followerId: jordan.id, followingId: randy.id },
      { followerId: jordan.id, followingId: maria.id },
      { followerId: maria.id, followingId: ana.id },
    ],
  })

  const conv1 = await prisma.conversation.create({
    data: {
      isGroup: false,
      participants: { create: [{ userId: randy.id }, { userId: maria.id }] },
    },
  })
  await prisma.chatMessage.createMany({
    data: [
      { conversationId: conv1.id, senderId: maria.id, text: "Hey! Are you coming to the Sunday open mat?" },
      { conversationId: conv1.id, senderId: randy.id, text: "Yeah, planning on it. Want to drill guard passing beforehand?" },
      { conversationId: conv1.id, senderId: maria.id, text: "See you at the open mat Sunday!" },
    ],
  })

  const conv2 = await prisma.conversation.create({
    data: {
      isGroup: false,
      participants: { create: [{ userId: randy.id }, { userId: kyle.id }] },
    },
  })
  await prisma.chatMessage.createMany({
    data: [{ conversationId: conv2.id, senderId: kyle.id, text: "Accepted your challenge, let's roll." }],
  })

  const conv3 = await prisma.conversation.create({
    data: {
      isGroup: true,
      name: "Atos Austin - Competition Team",
      avatarUrl: "/placeholder-logo.png",
      participants: { create: [{ userId: randy.id }, { userId: maria.id }, { userId: ana.id }] },
    },
  })
  await prisma.chatMessage.createMany({
    data: [{ conversationId: conv3.id, senderId: ana.id, text: "Rounds start at 6:30 sharp tonight." }],
  })

  console.log("Seed complete. Demo login: randy@example.com / password123 (any seeded user, password123)")
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
