const AboutTeaser = () => {
  return (
    <section id="about" className="py-24 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="glass rounded-2xl p-8 sm:p-12 relative overflow-hidden">
          {/* Subtle glow accent */}
          <div className="absolute -top-20 -right-20 w-60 h-60 bg-primary/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-20 -left-20 w-60 h-60 bg-accent/20 rounded-full blur-3xl" />

          <div className="relative z-10">
            <p className="text-primary uppercase tracking-[0.3em] text-sm font-medium mb-3">
              Who We Are
            </p>
            <h2 className="font-['Oswald'] text-3xl sm:text-4xl lg:text-5xl font-bold uppercase tracking-wider text-gradient-gold mb-6">
              Born in Ibiza
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-4">
              HFM Ibiza is more than a radio station — it's a movement. Broadcasting
              the freshest house, techno, and electronic sounds from the heart of the
              White Isle, we connect music lovers worldwide with the pulse of Ibiza's
              legendary club scene.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              From sunrise sets on the beach to peak-hour moments at the world's most
              iconic venues, HFM Ibiza curates the sound of the island 24/7. Our
              roster features both established legends and rising stars who define the
              future of electronic music.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutTeaser;
