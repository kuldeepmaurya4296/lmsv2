import { SignUp } from "@clerk/nextjs";
import FetaLogo from "@/components/FetaLogo";

export default function Page() {
  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-center gap-4 bg-[#f8fafc] p-6">
      <FetaLogo />
      <SignUp
        path="/sign-up"
        appearance={{
          elements: {
            logoBox: "hidden",
          },
        }}
      />
    </main>
  );
}
