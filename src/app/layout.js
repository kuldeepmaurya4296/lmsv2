import "./globals.css";
import "./styles.css";
import { ClerkProvider } from "@clerk/nextjs";
import { Toaster } from "@/components/ui/toaster";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

export const metadata = {
  title: "FETA LMS - Fakhri eCommerce Training Academy",
  description:
    "Private learning and operations platform for FETA (Fakhri eCommerce Training Academy).",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head></head>
      <body className="font-sans" suppressHydrationWarning>
        <ClerkProvider
          localization={{
            signIn: {
              start: {
                title: "Sign in to FETA LMS",
                subtitle: "Welcome back! Sign in to Fakhri eCommerce Training Academy",
              },
            },
            signUp: {
              start: {
                title: "Create your FETA LMS account",
                subtitle: "Join Fakhri eCommerce Training Academy",
              },
            },
          }}
        >
          {children}
        </ClerkProvider>
        <Toaster />
      </body>
    </html>
  );
}
