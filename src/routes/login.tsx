import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { AuthCard, DemoNotice } from "@/components/auth-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export const Route = createFileRoute("/login")({
  staticData: { sitemap: false },
  head: () => ({
    meta: [
      { title: "Login | GovtIndiaExam" },
      { name: "description", content: "Log in to your GovtIndiaExam account." },
      { property: "og:title", content: "Login | GovtIndiaExam" },
      { property: "og:description", content: "Log in to your GovtIndiaExam account." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: LoginPage,
});

function LoginPage() {
  const [submitted, setSubmitted] = useState(false);
  return (
    <AuthCard
      title="Login"
      subtitle="Welcome back."
      footer={
        <>
          New here?{" "}
          <Link to="/register" className="font-semibold text-primary hover:underline">
            Create an account
          </Link>
        </>
      }
    >
      <form
        className="space-y-4"
        onSubmit={(e) => {
          e.preventDefault();
          setSubmitted(true);
        }}
      >
        <div className="space-y-1.5">
          <Label htmlFor="login-id">Email or mobile number</Label>
          <Input id="login-id" name="id" autoComplete="username" required />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="login-password">Password</Label>
          <Input
            id="login-password"
            name="password"
            type="password"
            autoComplete="current-password"
            required
          />
        </div>
        {submitted && <DemoNotice />}
        <Button type="submit" className="w-full">
          Login
        </Button>
      </form>
    </AuthCard>
  );
}
