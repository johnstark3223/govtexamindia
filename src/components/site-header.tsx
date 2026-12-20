import { Link } from "@tanstack/react-router";
import { Calculator, Menu } from "lucide-react";
import logo from "@/assets/govtexam-logo.png.asset.json";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export const NAV = [
  { to: "/", label: "Home" },
  { to: "/contact", label: "Contact Us" },
  { to: "/about", label: "About Us" },
] as const;

export function Brand() {
  return (
    <Link to="/" className="flex shrink-0 items-center" aria-label="GovtIndiaExam home">
      <img src={logo.url} alt="GovtIndiaExam" width={83} height={44} className="h-11 w-auto" />
    </Link>
  );
}

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-card/95 backdrop-blur-sm">
      <div className="grid h-16 w-full grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 px-4 sm:px-6 lg:px-10">
        <Brand />
        <div className="col-start-3 flex items-center justify-end gap-2">
          <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
          {NAV.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              activeOptions={{ exact: true, includeSearch: false }}
              className="rounded-md px-3 py-2 text-sm font-semibold text-muted-foreground transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring data-[status=active]:bg-accent data-[status=active]:text-primary"
            >
              {n.label}
            </Link>
          ))}
          </nav>
          <Button asChild size="sm" className="hidden rounded-lg bg-amber-400 text-slate-950 shadow-sm hover:bg-amber-300 md:inline-flex">
            <Link to="/marks-calculator">
              <Calculator className="size-3.5" />
              Marks Calculator
            </Link>
          </Button>
          <nav className="flex items-center gap-2" aria-label="Account">
            <Button asChild variant="ghost" size="sm">
              <Link to="/login">Login</Link>
            </Button>
            <Button asChild size="sm">
              <Link to="/register">Register</Link>
            </Button>
          </nav>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="icon" className="md:hidden" aria-label="Menu">
                <Menu className="size-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-44">
              {NAV.map((n) => (
                <DropdownMenuItem key={n.to} asChild>
                  <Link to={n.to}>{n.label}</Link>
                </DropdownMenuItem>
              ))}
              <DropdownMenuItem asChild>
                <Link to="/marks-calculator">Marks Calculator</Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}
