// index.ts
// Query your database using the Accelerate Client extension

import { prisma } from './src/lib/prisma.js'

async function main() {
  console.log("Creating user via Prisma Client with Driver Adapter...")
  try {
    const user = await prisma.user.create({
      data: {
        name: 'Alice',
        email: `alice-${Date.now()}@prisma.io`,
      },
    })
    console.log("User created:", user)
  } catch (error) {
    console.error("Error creating user:", error)
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
