import { Button } from "@/components/ui/button";
import { Instagram } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src={heroBg}
          alt="Club atmosphere with crowd and stage lights"
          className="w-full h-full object-cover opacity-30"
          loading="eager"
        />
        <div className="absolute inset-0 bg-black/20" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/70 to-background" />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-accent/10" />
      </div>

      {/* Animated particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-primary/20 blur-3xl animate-pulse"
            style={{
              width: `${80 + i * 40}px`,
              height: `${80 + i * 40}px`,
              left: `${10 + i * 15}%`,
              top: `${20 + (i % 3) * 25}%`,
              animationDelay: `${i * 0.8}s`,
              animationDuration: `${3 + i}s`,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <p className="text-primary font-medium uppercase tracking-[0.3em] text-sm mb-6 animate-fade-in">
          The New Sound of House Music
        </p>
        <h1 className="font-['Oswald'] text-6xl sm:text-8xl lg:text-9xl font-bold tracking-wider mb-6 text-gradient-gold">
          HFM IBIZA
        </h1>
        <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-4">
          Broadcasting the finest house, techno, and electronic music direct from the White Isle.
        </p>
        <div className="glass inline-block rounded-2xl px-6 py-3 mb-10">
          <p className="text-primary font-semibold uppercase tracking-widest text-sm">
            ✦ Relaunch Coming May 2025 ✦
          </p>
        </div>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-4">
          <a
            href="https://www.instagram.com/hfmibiza/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button className="rounded-2xl px-8 py-6 text-base font-semibold uppercase tracking-wider glow-gold">
              <Instagram className="mr-2 h-5 w-5" />
              Follow on Instagram
            </Button>
          </a>
          <a href="#artists">
            <Button
              variant="outline"
              className="rounded-2xl px-8 py-6 text-base font-semibold uppercase tracking-wider border-primary/30 hover:bg-primary/10"
            >
              Meet Our Artists
            </Button>
          </a>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
