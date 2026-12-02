"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { LOCAL_DEMO_ACCOUNTS } from "@/lib/localAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function LocalDemoLoginCard() {
  const router = useRouter();
  const [email, setEmail] = useState("admin@feta.local");
  const [otp, setOtp] = useState("123456");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submitLogin(targetEmail, targetOtp) {
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/local-auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: targetEmail, otp: targetOtp }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setError(data.message || "Invalid credentials or OTP.");
        return;
      }
      router.push("/");
      router.refresh();
    } catch {
      setError("Network error while signing in.");
    } finally {
      setLoading(false);
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    await submitLogin(email, otp);
  };

  return (
    <Card className="w-full max-w-md border-emerald-200 bg-white shadow-md">
      <CardHeader>
        <CardTitle className="text-xl text-[#0f172a]">FETA LMS · Local Panel Login</CardTitle>
        <CardDescription>
          Use any panel credentials below with OTP <strong className="text-[#047857]">123456</strong> to test locally.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-5">
        <div className="space-y-2" role="region" aria-label="Demo panel credentials">
          {LOCAL_DEMO_ACCOUNTS.map((acc) => (
            <div
              key={acc.role}
              className="flex items-center justify-between gap-2 rounded-md border border-emerald-100 bg-[#f8fafc] p-2.5 text-sm"
            >
              <div>
                <p className="font-semibold text-[#3E3E3E]">{acc.label}</p>
                <p className="text-xs text-gray-700">
                  Email: <code className="font-mono">{acc.email}</code> | OTP:{" "}
                  <code className="font-mono font-semibold">{acc.otp}</code>
                </p>
              </div>
              <Button
                type="button"
                size="sm"
                variant="outline"
                disabled={loading}
                onClick={() => {
                  setEmail(acc.email);
                  setOtp(acc.otp);
                  submitLogin(acc.email, acc.otp);
                }}
              >
                Login
              </Button>
            </div>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="space-y-3 border-t pt-4">
          <div>
            <label htmlFor="demo-email" className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <Input
              id="demo-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@feta.local"
              required
            />
          </div>
          <div>
            <label htmlFor="demo-otp" className="block text-sm font-medium text-gray-700 mb-1">
              OTP
            </label>
            <Input
              id="demo-otp"
              type="text"
              inputMode="numeric"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              placeholder="123456"
              required
            />
          </div>
          {error && (
            <p role="alert" className="text-sm text-red-600">
              {error}
            </p>
          )}
          <Button
            type="submit"
            disabled={loading}
            className="w-full bg-[#047857] hover:bg-[#065f46] text-white"
          >
            {loading ? "Signing in..." : "Sign In with OTP"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
