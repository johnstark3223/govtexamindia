import { Link } from "@tanstack/react-router";
import logo from "@/assets/govtexam-logo.png.asset.json";
import { Button } from "@/components/ui/button";

export function Brand() {
  return (
    <Link to="/" className="flex min-w-0 items-center gap-2.5" aria-label="GovtExamIndia home">
      <img src={logo.url} alt="" width={68} height={36} className="h-9 w-auto shrink-0" />
      <span className="truncate text-base font-bold tracking-tight text-foreground max-[380px]:hidden">
        GovtExam<span className="text-primary">India</span>
      </span>
    </Link>
  );
}

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-card/95 backdrop-blur-sm">
      <div className="mx-auto grid h-16 max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 sm:px-6">
        <Brand />
        <nav className="flex shrink-0 items-center gap-2" aria-label="Account">
          <Button asChild variant="ghost" size="sm">
            <Link to="/login">Login</Link>
          </Button>
          <Button asChild size="sm">
            <Link to="/register">Register</Link>
          </Button>
        </nav>
      </div>
    </header>
  );
}
