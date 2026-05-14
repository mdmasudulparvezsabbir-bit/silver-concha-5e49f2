import { prisma } from "./src/lib/prisma.js";

async function main() {
  // Create a new user with a post
  try {
    const user = await prisma.user.create({
      data: {
        name: "Alice",
        email: `alice-${Date.now()}@prisma.io`,
        posts: {
          create: {
            title: "Hello World",
            content: "This is my first post!",
            published: true,
          },
        },
      },
      include: {
        posts: true,
      },
    });
    console.log("Created user:", user);

    // Fetch all users with their posts
    const allUsers = await prisma.user.findMany({
      include: {
        posts: true,
      },
      take: 5,
    });
    console.log("All users:", JSON.stringify(allUsers, null, 2));
  } catch (e) {
    console.error("Error running script:", e);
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
