import app from "./app";
import { connectDB } from "./config/db";
import { env } from "./config/env";
import { createDemoUser } from "./modules/auth/auth.service";

async function start() {
  await connectDB();

  // Create demo account on startup (idempotent)
  await createDemoUser();
  console.log("✅ Demo user ready → email: demo@oleyn.ai | password: demo1234");

  app.listen(env.PORT, () => {
    console.log(`🚀 Server running on http://localhost:${env.PORT}`);
  });
}

start().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});