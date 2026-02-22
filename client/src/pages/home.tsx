import Navbar from "@/components/layout/Navbar";
import { LocationCard } from "@/components/ui/LocationCard";
import { Button } from "@/components/ui/button";
import { ArrowRight, ArrowUpRight, Compass, Globe2, MapPin } from "lucide-react";

import topoBg from "@/assets/images/topo-pattern.png";
import img1 from "@/assets/images/landscape-1.png";
import img2 from "@/assets/images/landscape-2.png";
import img3 from "@/assets/images/landscape-3.png";

export default function Home() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />

      <main className="flex-grow pt-20">
        {/* Hero Section */}
        <section className="relative min-h-[90vh] flex items-center overflow-hidden border-b border-border/50">
          <div 
            className="absolute inset-0 bg-cover bg-center opacity-[0.03] mix-blend-multiply pointer-events-none"
            style={{ backgroundImage: `url(${topoBg})` }}
          />
          
          <div className="container mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-3 mb-8 px-4 py-2 rounded-full border border-border bg-card/50 backdrop-blur-sm" data-testid="badge-latest">
                <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                <span className="text-sm font-medium tracking-wide text-muted-foreground uppercase">Latest Issue — Vol. IV</span>
              </div>
              
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-semibold text-foreground leading-[1.1] tracking-tight mb-6">
                Chart the <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Unknown.</span>
              </h1>
              
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-10 max-w-xl font-light">
                An editorial exploration of the world's most dramatic topographies, forgotten coordinates, and profound geographical wonders.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="rounded-full px-8 text-base h-14 shadow-lg hover:shadow-xl transition-all group" data-testid="btn-start-exploring">
                  Start Exploring
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button variant="outline" size="lg" className="rounded-full px-8 text-base h-14 bg-background/50 backdrop-blur-sm hover:bg-muted" data-testid="btn-view-atlas">
                  <Globe2 className="w-4 h-4 mr-2 text-muted-foreground" />
                  View the Atlas
                </Button>
              </div>
            </div>

            {/* Featured Image Collage */}
            <div className="relative hidden lg:block h-[600px] w-full">
              <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[85%] h-[85%] rounded-lg overflow-hidden border border-border shadow-2xl z-20 transition-transform duration-700 hover:scale-[1.02]">
                <img src={img1} alt="Mountain Peaks" className="w-full h-full object-cover" />
                <div className="absolute bottom-6 left-6 right-6 bg-background/90 backdrop-blur-md p-4 flex justify-between items-center border border-border/50">
                  <div>
                    <h4 className="font-serif font-semibold text-lg">Aiguille du Midi</h4>
                    <p className="text-xs text-muted-foreground font-mono">45°52′44″N 6°53′18″E</p>
                  </div>
                  <Button variant="ghost" size="icon" className="rounded-full shrink-0">
                    <ArrowUpRight className="w-5 h-5 text-primary" strokeWidth={1.5} />
                  </Button>
                </div>
              </div>
              <div className="absolute left-0 bottom-10 w-[45%] h-[45%] rounded-lg overflow-hidden border border-border shadow-xl z-30 transition-transform duration-700 hover:-translate-y-2">
                <img src={img2} alt="Coastal Cliffs" className="w-full h-full object-cover" />
              </div>
              <div className="absolute right-12 -top-4 w-[30%] h-[35%] rounded-lg overflow-hidden border border-border shadow-lg z-10 opacity-80 mix-blend-luminosity">
                <img src={img3} alt="Desert Dunes" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </section>

        {/* Featured Locations */}
        <section className="py-32 bg-muted/30">
          <div className="container mx-auto px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
              <div className="max-w-2xl">
                <h2 className="text-4xl md:text-5xl font-serif font-semibold mb-6 text-foreground">Recent Expeditions</h2>
                <p className="text-lg text-muted-foreground">
                  Our cartographers and photographers document the shifting landscapes of our planet, from eroding coastlines to advancing dunes.
                </p>
              </div>
              <Button variant="ghost" className="hidden md:inline-flex rounded-full" data-testid="btn-view-all">
                View All Archives
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <LocationCard 
                title="The Sinking Shores of Twelve Apostles"
                region="Oceania"
                coordinates="38°39′57″S 143°06′16″E"
                image={img2}
                description="Limestone stacks off the shore of Port Campbell National Park, sculpted by extreme Southern Ocean weather over millions of years."
                featured={true}
              />
              <LocationCard 
                title="Dunes of the Empty Quarter"
                region="Arabian Peninsula"
                coordinates="20°00′N 50°00′E"
                image={img3}
                description="The Rub' al Khali encompasses most of the southern third of the Arabian Peninsula, forming the largest continuous sand desert in the world."
              />
              <LocationCard 
                title="Mont Blanc Massif"
                region="Alps, Europe"
                coordinates="45°50′01″N 6°51′54″E"
                image={img1}
                description="A stunning mountain range in the Alps, straddling the borders of France, Italy, and Switzerland, featuring some of the highest peaks in Europe."
              />
            </div>
          </div>
        </section>

        {/* Topographic Element Section */}
        <section className="relative py-40 overflow-hidden bg-primary text-primary-foreground border-y border-border/20">
          <div 
            className="absolute inset-0 bg-cover bg-center opacity-10 mix-blend-overlay pointer-events-none invert"
            style={{ backgroundImage: `url(${topoBg})` }}
          />
          <div className="container mx-auto px-6 relative z-10 text-center max-w-4xl">
            <MapPin className="w-12 h-12 mx-auto mb-8 text-accent opacity-80" strokeWidth={1} />
            <h2 className="text-4xl md:text-6xl font-serif font-semibold mb-8 leading-tight text-white">
              Every coordinate holds a story waiting to be uncovered.
            </h2>
            <p className="text-xl text-primary-foreground/70 font-light mb-12 max-w-2xl mx-auto">
              Join our guild of explorers and cartographers to receive monthly dispatches from the edge of the map.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="h-14 px-6 rounded-full bg-primary-foreground/10 border border-primary-foreground/20 text-white placeholder:text-primary-foreground/50 focus:outline-none focus:ring-2 focus:ring-accent flex-grow"
                data-testid="input-newsletter-email"
              />
              <Button size="lg" className="rounded-full h-14 px-8 bg-accent text-accent-foreground hover:bg-accent/90" data-testid="btn-newsletter-subscribe">
                Join Guild
              </Button>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-background py-16 border-t border-border/50">
        <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <Compass className="w-5 h-5 text-primary" strokeWidth={1.5} />
            <span className="font-serif text-xl font-semibold tracking-tight text-foreground">Terra</span>
          </div>
          <p className="text-sm text-muted-foreground text-center md:text-left">
            &copy; {new Date().getFullYear()} Terra Cartographic Society. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-sm text-muted-foreground hover:text-foreground">Instagram</a>
            <a href="#" className="text-sm text-muted-foreground hover:text-foreground">Twitter</a>
            <a href="#" className="text-sm text-muted-foreground hover:text-foreground">Dribbble</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
