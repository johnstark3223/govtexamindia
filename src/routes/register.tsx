import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { AuthCard, DemoNotice } from "@/components/auth-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export const Route = createFileRoute("/register")({
  staticData: { sitemap: false },
  head: () => ({
    meta: [
      { title: "Register | GovtExamIndia" },
      { name: "description", content: "Create your GovtExamIndia account." },
      { property: "og:title", content: "Register | GovtExamIndia" },
      { property: "og:description", content: "Create your GovtExamIndia account." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: RegisterPage,
});

function RegisterPage() {
  const [submitted, setSubmitted] = useState(false);
  return (
    <AuthCard
      title="Register"
      subtitle="Create your account."
      footer={
        <>
          Already registered?{" "}
          <Link to="/login" className="font-semibold text-primary hover:underline">
            Login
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
          <Label htmlFor="reg-name">Full name</Label>
          <Input id="reg-name" name="name" autoComplete="name" required />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label htmlFor="reg-mobile">Mobile number</Label>
            <Input
              id="reg-mobile"
              name="mobile"
              type="tel"
              inputMode="numeric"
              autoComplete="tel"
              required
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="reg-email">Email</Label>
            <Input id="reg-email" name="email" type="email" autoComplete="email" required />
          </div>
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="reg-password">Password</Label>
          <Input
            id="reg-password"
            name="password"
            type="password"
            autoComplete="new-password"
            required
          />
        </div>
        {submitted && <DemoNotice />}
        <Button type="submit" className="w-full">
          Create account
        </Button>
      </form>
    </AuthCard>
  );
}
