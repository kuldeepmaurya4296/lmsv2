import { SignIn } from "@clerk/nextjs";
import LocalDemoLoginCard from "@/components/auth/LocalDemoLoginCard";
import FetaLogo from "@/components/FetaLogo";
import { isLocalDemoAuthEnabled } from "@/lib/localAuth";

export default function Page() {
  const showLocalDemo = isLocalDemoAuthEnabled();

  return (
    <main className="flex min-h-screen w-full flex-col lg:flex-row items-center justify-center gap-8 bg-[#f8fafc] p-6">
      {showLocalDemo && <LocalDemoLoginCard />}
      <div className="flex flex-col items-center gap-4">
        <FetaLogo />
        <SignIn
          path="/sign-in"
          appearance={{
            elements: {
              logoBox: "hidden",
            },
          }}
        />
      </div>
    </main>
  );
}
