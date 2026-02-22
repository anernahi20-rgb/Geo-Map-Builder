import { Link } from "wouter";
import { Compass, Search, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border/40">
      <div className="container mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-12">
          <Link href="/">
            <a className="flex items-center gap-2 group" data-testid="link-home">
              <Compass className="w-6 h-6 text-primary group-hover:rotate-45 transition-transform duration-500 ease-out" strokeWidth={1.5} />
              <span className="font-serif text-2xl font-semibold tracking-tight text-foreground">Terra</span>
            </a>
          </Link>
          
          <nav className="hidden md:flex items-center gap-8">
            <Link href="/explore">
              <a className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors" data-testid="link-explore">Explore</a>
            </Link>
            <Link href="/atlas">
              <a className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors" data-testid="link-atlas">Atlas</a>
            </Link>
            <Link href="/journal">
              <a className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors" data-testid="link-journal">Journal</a>
            </Link>
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" className="rounded-full text-muted-foreground hover:text-foreground" data-testid="btn-search">
            <Search className="w-5 h-5" strokeWidth={1.5} />
          </Button>
          <Button variant="default" className="hidden md:flex rounded-full px-6 font-medium shadow-sm hover:shadow-md transition-all" data-testid="btn-subscribe">
            Subscribe
          </Button>
          <Button variant="ghost" size="icon" className="md:hidden rounded-full" data-testid="btn-menu">
            <Menu className="w-5 h-5" strokeWidth={1.5} />
          </Button>
        </div>
      </div>
    </header>
  );
}
