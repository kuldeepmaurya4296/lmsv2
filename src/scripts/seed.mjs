import fs from "fs";
import path from "path";
import dbConnect from "../lib/dbConnect.js";
import { seedDatabaseFromDataDir } from "../lib/localSeed.js";
import User from "../models/User.js";

// Load .env manually when running via node CLI
const envPath = path.join(process.cwd(), ".env");
if (fs.existsSync(envPath)) {
  for (const line of fs.readFileSync(envPath, "utf8").split("\n")) {
    const match = line.match(/^\s*([A-Za-z0-9_]+)\s*=\s*(.*)\s*$/);
    if (match && !process.env[match[1]]) {
      process.env[match[1]] = match[2].replace(/^["']|["']$/g, "");
    }
  }
}

async function main() {
  const args = process.argv.slice(2);
  const reset = args.includes("--reset");
  const clerkIdArg = args.find((a) => a.startsWith("--clerk-id="))?.split("=")[1];
  const roleArg = args.find((a) => a.startsWith("--role="))?.split("=")[1];

  await dbConnect();
  await seedDatabaseFromDataDir({ reset });

  if (clerkIdArg && roleArg) {
    await User.findOneAndUpdate(
      { userId: clerkIdArg },
      { userId: clerkIdArg, role: roleArg, isEnrolledForm: true },
      { upsert: true, new: true }
    );
    console.log(`Updated Clerk user ${clerkIdArg} to role "${roleArg}".`);
  }

  console.log("Database seeded successfully from data/ folder.");
  process.exit(0);
}

main().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
