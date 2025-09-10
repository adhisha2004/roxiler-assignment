import bcrypt from "bcrypt";

const plainPassword = "@Adhisha123";
const hashFromDb = "$2b$10$1N5bPT1hd8Iyt0trNkz2p.tcjKxOG6OZrASN69K1rMbbm32ySWPFG"; // paste exactly what you see in Prisma Studio

bcrypt.compare(plainPassword, hashFromDb).then((result) => {
  console.log("Password matches?", result);
});
