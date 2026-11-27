
const app = require("./app");
const prisma = require("./config/database");

const PORT = process.env.PORT || 5000;

const server = app.listen(PORT, async () => {
  try {
    await prisma.$connect();
    console.log(`WorkSphere API running on port ${PORT}`);
    console.log("Database connected successfully");
  } catch (error) {
    console.error("Database connection failed:", error.message);
    server.close(() => process.exit(1));
  }
});

const shutdown = async () => {
  server.close(async () => {
    await prisma.$disconnect();
    process.exit(0);
  });
};

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
