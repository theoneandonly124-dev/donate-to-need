import { useMemo, useState } from "react";
import { Heart, Search, ShieldCheck, Sparkles } from "lucide-react";
import heroImage from "@/assets/hero.jpg";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CauseFilter } from "@/components/CauseFilter";
import { HospitalCard } from "@/components/HospitalCard";
import { hospitals, ALL_COUNTRIES, type Cause } from "@/data/hospitals";

const Index = () => {
  const [cause, setCause] = useState<Cause | "All">("All");
  const [country, setCountry] = useState<string>("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    return hospitals.filter((h) => {
      const matchCause = cause === "All" || h.causes.includes(cause);
      const matchCountry = country === "All" || h.country === country;
      const q = query.trim().toLowerCase();
      const matchQuery =
        !q ||
        h.name.toLowerCase().includes(q) ||
        h.location.toLowerCase().includes(q) ||
        h.country.toLowerCase().includes(q) ||
        h.description.toLowerCase().includes(q);
      return matchCause && matchCountry && matchQuery;
    });
  }, [cause, country, query]);

  return (
    <div className="min-h-screen bg-gradient-soft">
      <header className="absolute left-0 right-0 top-0 z-20">
        <nav className="container flex items-center justify-between py-6">
          <a href="#" className="flex items-center gap-2 text-primary-foreground">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-primary-foreground/15 backdrop-blur-sm">
              <Heart className="h-5 w-5 fill-current" />
            </span>
            <span className="font-display text-xl font-semibold">HealHub</span>
          </a>
          <a
            href="#hospitals"
            className="hidden text-sm font-medium text-primary-foreground/90 transition-colors hover:text-primary-foreground sm:block"
          >
            Browse hospitals →
          </a>
        </nav>
      </header>

      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="Hopeful sunrise through a hospital window"
            className="h-full w-full object-cover"
            width={1600}
            height={900}
          />
          <div className="absolute inset-0 bg-gradient-hero" />
        </div>

        <div className="relative container flex min-h-[78vh] flex-col items-center justify-center pb-20 pt-32 text-center text-primary-foreground">
          <span className="mb-6 inline-flex animate-fade-up items-center gap-2 rounded-full border border-primary-foreground/25 bg-primary-foreground/10 px-4 py-1.5 text-xs font-medium backdrop-blur-sm">
            <Sparkles className="h-3.5 w-3.5" />
            Verified hospitals · Direct donation links
          </span>

          <h1
            className="mb-6 max-w-4xl animate-fade-up font-display text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl md:text-7xl"
            style={{ animationDelay: "80ms" }}
          >
            Give where it
            <span className="italic text-accent"> heals </span>
            most.
          </h1>

          <p
            className="mb-10 max-w-2xl animate-fade-up text-lg leading-relaxed text-primary-foreground/90 sm:text-xl"
            style={{ animationDelay: "160ms" }}
          >
            Choose the cause that moves you — cancer care, severe burns, children's wards,
            cardiac units — and donate directly to a hospital making a difference.
          </p>

          <a
            href="#hospitals"
            className="animate-fade-up inline-flex h-14 items-center justify-center gap-2 rounded-full bg-gradient-warm px-10 text-base font-semibold text-accent-foreground shadow-glow transition-transform duration-300 hover:scale-[1.03]"
            style={{ animationDelay: "240ms" }}
          >
            <Heart className="h-5 w-5 fill-current" />
            Find a hospital to support
          </a>

          <div
            className="mt-12 grid w-full max-w-2xl animate-fade-up grid-cols-3 gap-4 text-left"
            style={{ animationDelay: "320ms" }}
          >
            {[
              { icon: ShieldCheck, label: "Verified", value: "100%" },
              { icon: Heart, label: "Causes", value: "8+" },
              { icon: Sparkles, label: "Hospitals", value: `${hospitals.length}` },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-primary-foreground/15 bg-primary-foreground/10 p-4 backdrop-blur-sm"
              >
                <stat.icon className="mb-2 h-5 w-5 text-accent" />
                <div className="font-display text-2xl font-semibold">{stat.value}</div>
                <div className="text-xs uppercase tracking-wider text-primary-foreground/70">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="hospitals" className="container py-20 md:py-28">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="mb-4 font-display text-4xl font-semibold tracking-tight text-foreground md:text-5xl">
            Find your cause
          </h2>
          <p className="text-lg text-muted-foreground">
            Filter by what matters to you. Every donate button takes you straight to the
            hospital's official donation page.
          </p>
        </div>

        <div className="mx-auto mb-8 flex max-w-2xl flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search hospitals, cities, or keywords…"
              className="h-12 rounded-full border-border bg-card pl-11 pr-4 text-base shadow-soft focus-visible:ring-primary"
              aria-label="Search hospitals"
            />
          </div>
          <Select value={country} onValueChange={setCountry}>
            <SelectTrigger
              aria-label="Filter by country"
              className="h-12 w-full rounded-full border-border bg-card px-5 text-base shadow-soft sm:w-56"
            >
              <SelectValue placeholder="All countries" />
            </SelectTrigger>
            <SelectContent className="max-h-72">
              <SelectItem value="All">All countries</SelectItem>
              {ALL_COUNTRIES.map((c) => (
                <SelectItem key={c} value={c}>
                  {c}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="mb-12">
          <CauseFilter selected={cause} onChange={setCause} />
        </div>

        {filtered.length === 0 ? (
          <div className="mx-auto max-w-md rounded-3xl border border-dashed border-border bg-card p-12 text-center">
            <Heart className="mx-auto mb-4 h-10 w-10 text-muted-foreground" />
            <h3 className="mb-2 font-display text-xl font-semibold">No matches yet</h3>
            <p className="text-sm text-muted-foreground">
              Try a different cause or clear your search.
            </p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((h) => (
              <HospitalCard key={h.id} hospital={h} />
            ))}
          </div>
        )}
      </section>

      <footer className="border-t border-border bg-card/50">
        <div className="container flex flex-col items-center justify-between gap-4 py-10 text-sm text-muted-foreground sm:flex-row">
          <div className="flex items-center gap-2">
            <Heart className="h-4 w-4 text-primary" />
            <span className="font-display font-semibold text-foreground">HealHub</span>
            <span>· A directory of hospitals worth supporting.</span>
          </div>
          <p>Donations are processed by each hospital's official site.</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
