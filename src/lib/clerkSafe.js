import { clerkClient } from "@clerk/nextjs/server";
import { getDummyClerkProfile } from "./localAuth";

export async function getClerkUserSafe(userId) {
  if (!userId || String(userId).startsWith("dummy_")) {
    return getDummyClerkProfile(userId || "dummy_student_1");
  }
  try {
    const client = await clerkClient();
    return await client.users.getUser(userId);
  } catch {
    return getDummyClerkProfile(userId);
  }
}
