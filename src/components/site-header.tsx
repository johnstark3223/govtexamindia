import { Link } from "@tanstack/react-router";
import logo from "@/assets/govtexam-logo.png.asset.json";
import { Button } from "@/components/ui/button";

export function Brand() {
  return (
    <Link to="/" className="flex shrink-0 items-center" aria-label="GovtExamIndia home">
      <img src={logo.url} alt="GovtExamIndia" width={83} height={44} className="h-11 w-auto" />
    </Link>
  );
}

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-card/95 backdrop-blur-sm">
      <div className="grid h-16 w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 sm:px-6 lg:px-10">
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
