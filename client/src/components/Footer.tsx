import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SiInstagram, SiWhatsapp } from "react-icons/si";
import { Mail, Phone, MapPin } from "lucide-react";
import logoImage from "@assets/IMG-20251219-WA0003_1766638851391.jpg";

export function Footer() {
  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // todo: remove mock functionality - implement newsletter subscription
    console.log("Newsletter submitted");
  };

  const quickLinks = [
    { label: "Home", href: "#home" },
    { label: "Services", href: "#services" },
    { label: "Design Studio", href: "#design-studio" },
    { label: "Portfolio", href: "#portfolio" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <footer className="bg-muted/50 border-t" data-testid="footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img 
              // src={logoImage} 
              src="/images/IMG-20251219-WA0003_1766638851391.jpg"
              alt="Design Dreamz Studio" className="h-12 w-auto" />
              <span className="font-semibold text-lg">Design Dreamz Studio</span>
            </div>
            <p className="text-muted-foreground mb-4">
              Transforming dreams into reality through technology. Expert services in 
              product design, CAD prototyping, and 3D printing.
            </p>
            <div className="flex gap-2">
              <Button size="icon" variant="ghost" asChild>
                <a href="https://www.instagram.com/designdreamzstudio/" target="_blank" rel="noopener noreferrer">
                  <SiInstagram className="h-5 w-5" />
                </a>
              </Button>
              <Button size="icon" variant="ghost" asChild>
                <a href="https://wa.me/919666694248" target="_blank" rel="noopener noreferrer">
                  <SiWhatsapp className="h-5 w-5" />
                </a>
              </Button>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-muted-foreground hover:text-foreground transition-colors"
                    onClick={(e) => {
                      e.preventDefault();
                      document.querySelector(link.href)?.scrollIntoView({ behavior: "smooth" });
                    }}
                    data-testid={`link-footer-${link.label.toLowerCase().replace(" ", "-")}`}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4">Stay Updated</h3>
            <p className="text-muted-foreground mb-4">
              Subscribe to our newsletter for design tips and updates.
            </p>
            <form onSubmit={handleNewsletterSubmit} className="flex gap-2 flex-wrap">
              <Input
                type="email"
                placeholder="Enter your email"
                className="flex-1 min-w-[200px]"
                data-testid="input-newsletter"
              />
              <Button type="submit" data-testid="button-subscribe">
                Subscribe
              </Button>
            </form>
          </div>
        </div>

        <div className="border-t mt-8 pt-8 text-center text-muted-foreground">
          <div className="mb-4 space-y-2">
            <p className="flex items-center justify-center gap-2">
              <Mail className="h-4 w-4" />
              info@designdreamzstudio.com
            </p>
            <p className="flex items-center justify-center gap-2">
              <Phone className="h-4 w-4" />
              +91 96666 94248, +91 81432 76325
            </p>
            <p className="flex items-center justify-center gap-2">
              <MapPin className="h-4 w-4" />
              Vijayawada, AP, India
            </p>
          </div>
          <p>
            &copy; {new Date().getFullYear()} Design Dreamz Studio. All rights reserved.
          </p>
          <p className="text-sm mt-1">
            Serving designers and innovators with passion and precision.
          </p>
        </div>
      </div>
    </footer>
  );
}
