import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const email = "aadhishaurkudkar@gmail.com";
  const name = "Adhisha Urkudkar";
  const passwordHash = "$2b$10$1N5bPT1hd8Iyt0trNkz2p.tcjKxOG6OZrASN69K1rMbbm32ySWPFG"; // hash for @Adhisha123

  const user = await prisma.user.upsert({
    where: { email },
    update: { passwordHash },
    create: {
      email,
      name,
      address: "Nagpur",
      passwordHash,
      role: "USER",
    },
  });

  console.log("✅ User created/updated:", user);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
