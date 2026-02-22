import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface LocationCardProps {
  title: string;
  region: string;
  coordinates: string;
  image: string;
  description: string;
  featured?: boolean;
}

export function LocationCard({ title, region, coordinates, image, description, featured = false }: LocationCardProps) {
  return (
    <article 
      className={cn(
        "group relative flex flex-col overflow-hidden bg-card border border-border/50 transition-all duration-500 hover:border-primary/20 hover:shadow-2xl",
        featured ? "md:col-span-2 md:flex-row min-h-[400px]" : "col-span-1 min-h-[480px]"
      )}
      data-testid={`card-location-${title.toLowerCase().replace(/\s+/g, '-')}`}
    >
      <div className={cn(
        "relative overflow-hidden bg-muted",
        featured ? "md:w-3/5 w-full h-[300px] md:h-auto" : "w-full h-[280px]"
      )}>
        <img 
          src={image} 
          alt={title} 
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-transparent opacity-60" />
        
        <div className="absolute top-4 left-4 flex gap-2">
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-background/90 backdrop-blur-sm text-xs font-medium text-foreground uppercase tracking-widest shadow-sm">
            {region}
          </span>
        </div>
      </div>

      <div className={cn(
        "flex flex-col flex-grow p-8 bg-card",
        featured ? "md:w-2/5 md:p-12 justify-center" : ""
      )}>
        <div className="mb-4 flex items-center justify-between text-xs font-medium text-muted-foreground tracking-widest font-mono">
          <span>{coordinates}</span>
          <ArrowUpRight className="w-4 h-4 opacity-0 -translate-y-2 translate-x-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 text-primary" strokeWidth={1.5} />
        </div>
        
        <h3 className={cn(
          "font-serif font-semibold text-foreground mb-4",
          featured ? "text-4xl leading-tight" : "text-2xl"
        )}>
          {title}
        </h3>
        
        <p className="text-muted-foreground leading-relaxed flex-grow">
          {description}
        </p>

        <div className="mt-8 pt-6 border-t border-border/50 flex items-center gap-4 group/btn cursor-pointer">
          <span className="text-sm font-semibold tracking-wide text-primary uppercase">Read Dossier</span>
          <div className="w-8 h-[1px] bg-primary/40 transition-all duration-300 group-hover/btn:w-12 group-hover/btn:bg-primary" />
        </div>
      </div>
    </article>
  );
}
