import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Skeleton } from "@/components/ui/skeleton";

const FeaturedArtists = () => {
  const { data: artists, isLoading } = useQuery({
    queryKey: ["featured-artists"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("artists")
        .select("*")
        .order("sort_order", { ascending: true })
        .limit(4);
      if (error) throw error;
      return data;
    },
  });

  return (
    <section id="artists" className="py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-primary uppercase tracking-[0.3em] text-sm font-medium mb-3">
            The Lineup
          </p>
          <h2 className="font-['Oswald'] text-4xl sm:text-5xl lg:text-6xl font-bold uppercase tracking-wider text-gradient-gold">
            Featured Artists
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {isLoading
            ? Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="glass rounded-2xl p-4">
                  <Skeleton className="w-full aspect-square rounded-xl mb-4" />
                  <Skeleton className="h-6 w-3/4 mb-2" />
                  <Skeleton className="h-4 w-full" />
                </div>
              ))
            : artists?.map((artist) => (
                <div
                  key={artist.id}
                  className="glass rounded-2xl p-4 group hover:glow-gold transition-all duration-500"
                >
                  <div className="overflow-hidden rounded-xl mb-4">
                    <img
                      src={artist.image_url || "/placeholder.svg"}
                      alt={artist.name}
                      className="w-full aspect-square object-cover rounded-xl group-hover:scale-105 transition-transform duration-700"
                      loading="lazy"
                    />
                  </div>
                  <h3 className="font-['Oswald'] text-xl font-semibold uppercase tracking-wider text-foreground">
                    {artist.name}
                  </h3>
                  <p className="text-sm text-muted-foreground mt-2 line-clamp-2">
                    {artist.bio}
                  </p>
                </div>
              ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedArtists;
