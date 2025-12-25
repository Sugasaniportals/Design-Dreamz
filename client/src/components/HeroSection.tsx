import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";
//import heroImage from "@assets/generated_images/3d_geometric_hero_background.png";
//import logoImage from "@assets/IMG-20251219-WA0003_1766638851391.jpg";
import heroImage from "@public/images/3d_geometric_hero_background.png";
import logoImage from "@pub/images/IMG-20251219-WA0003_1766638851391.jpg";

export function HeroSection() {
  const handleScrollTo = (id: string) => {
    const element = document.querySelector(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      data-testid="section-hero"
    >
      <div
        className="absolute inset-0 bg-cover bg-center"
        // style={{ backgroundImage: `url(${heroImage})` }}
        style={{
          backgroundImage:
            "url(/images/3d_geometric_hero_background.png)",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/80" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-20">
        <div className="flex justify-center mb-8">
          <img
            // src={logoImage}
            src="/images/IMG-20251219-WA0003_1766638851391.jpg"
            alt="Design Dreamz Studio"
            className="h-40 w-auto sm:h-48 drop-shadow-2xl"
            data-testid="img-hero-logo"
          />
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 tracking-tight">
          Dreams <span className="text-primary">→</span> Reality
          <br />
          <span className="text-primary">through Technology</span>
        </h1>

        <p className="text-lg sm:text-xl text-white/90 mb-8 max-w-2xl mx-auto">
          Expert services in Product & Plastic Design, CAD Prototypes, Custom 3D Prints, 
          Student Projects, and CAD Training. Transform your ideas into tangible reality.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center flex-wrap">
          <Button
            size="lg"
            onClick={() => handleScrollTo("#design-studio")}
            className="gap-2"
            data-testid="button-explore-studio"
          >
            <Sparkles className="h-5 w-5" />
            Explore Design Studio
          </Button>
          <Button
            size="lg"
            variant="outline"
            onClick={() => handleScrollTo("#portfolio")}
            className="gap-2 bg-white/10 backdrop-blur-md border-white/30 text-white"
            data-testid="button-view-work"
          >
            View Our Work
            <ArrowRight className="h-5 w-5" />
          </Button>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center pt-2">
          <div className="w-1.5 h-3 bg-white/70 rounded-full" />
        </div>
      </div>
    </section>
  );
}
