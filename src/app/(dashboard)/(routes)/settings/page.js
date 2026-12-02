import { UserProfile } from "@clerk/nextjs";
import { getCurrentUser } from "@/utils/User";
import { getClerkUserSafe } from "@/lib/clerkSafe";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Image from "next/image";

async function page() {
  const userDb = await getCurrentUser();
  const isLocalDemo = userDb?.userId?.startsWith("dummy_");

  if (isLocalDemo) {
    const profile = await getClerkUserSafe(userDb.userId);
    const email = profile?.emailAddresses?.[0]?.emailAddress || "";

    return (
      <main className="bg-[#f8fafc] min-h-screen flex justify-center items-center p-6">
        <Card className="w-full max-w-md bg-white shadow-md">
          <CardHeader className="flex flex-row items-center gap-4">
            <Image
              src={profile.imageUrl || "/placeholder.svg"}
              alt={`${profile.firstName} ${profile.lastName}`}
              width={56}
              height={56}
              className="rounded-full object-cover"
            />
            <div>
              <CardTitle>
                {profile.firstName} {profile.lastName}
              </CardTitle>
              <CardDescription className="capitalize">
                Local Demo Session · {userDb.role} Panel
              </CardDescription>
            </div>
          </CardHeader>
          <CardContent className="space-y-2 text-sm text-gray-700">
            <p>
              <strong>Email:</strong> {email}
            </p>
            <p>
              <strong>Role:</strong> <span className="capitalize">{userDb.role}</span>
            </p>
            <p>
              <strong>User ID:</strong> <code className="font-mono">{userDb.userId}</code>
            </p>
            <p className="pt-2 text-xs text-gray-500">
              Clerk&apos;s <code>&lt;UserProfile /&gt;</code> is shown here when signed in with a real Clerk account. Use <strong>Switch Panel</strong> in the top bar to test another role.
            </p>
          </CardContent>
        </Card>
      </main>
    );
  }

  return (
    <main className="bg-[#f8fafc] min-h-screen flex justify-center items-center">
      <div className="flex justify-center items-center h-[800px]">
        <UserProfile routing="hash" />
      </div>
    </main>
  );
}

export default page;
