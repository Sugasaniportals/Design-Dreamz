import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Box, Cpu, GraduationCap, Layers, Printer } from "lucide-react";

interface Service {
  icon: typeof Box;
  title: string;
  description: string;
}

const services: Service[] = [
  {
    icon: Box,
    title: "Product & Plastic Design",
    description:
      "Transform your concepts into manufacturable product designs with precision engineering and aesthetic appeal.",
  },
  {
    icon: Cpu,
    title: "CAD Prototypes",
    description:
      "Professional CAD modeling and prototyping services using industry-standard software for accurate technical drawings.",
  },
  {
    icon: Printer,
    title: "Custom 3D Prints",
    description:
      "High-quality 3D printing services with various materials and finishes to bring your designs to life.",
  },
  {
    icon: Layers,
    title: "Student Projects",
    description:
      "Support for academic projects with expert guidance on design methodology and technical implementation.",
  },
  {
    icon: GraduationCap,
    title: "CAD Training",
    description:
      "Comprehensive training programs in CAD software for beginners to advanced users seeking professional skills.",
  },
];

export function ServicesSection() {
  return (
    <section
      id="services"
      className="py-20 px-4 sm:px-6 lg:px-8 bg-background"
      data-testid="section-services"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Our Services</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Comprehensive design and prototyping solutions to bring your ideas from concept to reality
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <Card
              key={index}
              className="hover-elevate transition-all duration-300"
              data-testid={`card-service-${index}`}
            >
              <CardHeader className="flex flex-row items-center gap-4 pb-2">
                <div className="p-2 bg-primary/10 rounded-md">
                  <service.icon className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-lg">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
