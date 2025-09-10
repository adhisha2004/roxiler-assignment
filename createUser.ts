import { PrismaClient } from "@prisma/client";
import bcrypt from "bcrypt";

const prisma = new PrismaClient();

async function main() {
  const email = "aadhishaurkudkar@gmail.com";
  const password = "@Adhisha123";
  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await prisma.user.create({
    data: {
      name: "Adhisha Urkudkar",
      email: email,
      address: "Test Address",
      passwordHash: hashedPassword,
      role: "USER",
    },
  });

  console.log("✅ User created:", user);
}

main()
  .catch((e) => {
    console.error(e);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
