import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Award, Clock, Users } from "lucide-react";

const stats = [
  { icon: Clock, value: "5+", label: "Years Experience" },
  { icon: Award, value: "200+", label: "Projects Completed" },
  { icon: Users, value: "50+", label: "Students Trained" },
];

const expertise = [
  "SolidWorks",
  "AutoCAD",
  "Fusion 360",
  "Catia V5 & V6",
  "FDM Printing",
  "SLA Printing",
  "Design Consulting",
];

export function AboutSection() {
  return (
    <section
      id="about"
      className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30"
      data-testid="section-about"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold mb-6">About Design Dreamz Studio</h2>
            <p className="text-muted-foreground text-lg mb-6">
              At Design Dreamz Studio, we believe in transforming dreams into tangible reality 
              through the power of technology. Our team of skilled designers and engineers 
              combines creativity with technical expertise to deliver exceptional product designs, 
              prototypes, and training services.
            </p>
            <p className="text-muted-foreground text-lg mb-8">
              Whether you're an entrepreneur with a product idea, a student working on a project, 
              or a professional seeking CAD training, we provide personalized solutions that meet 
              your unique needs. Our commitment to quality and innovation drives everything we do.
            </p>

            <div className="mb-8">
              <h3 className="font-semibold text-lg mb-3">Our Expertise</h3>
              <div className="flex flex-wrap gap-2">
                {expertise.map((skill) => (
                  <Badge key={skill} variant="secondary" data-testid={`badge-skill-${skill.toLowerCase().replace(" ", "-")}`}>
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {stats.map((stat, index) => (
                <Card key={index} className="text-center" data-testid={`card-stat-${index}`}>
                  <CardContent className="pt-6">
                    <div className="flex justify-center mb-3">
                      <div className="p-3 bg-primary/10 rounded-full">
                        <stat.icon className="h-6 w-6 text-primary" />
                      </div>
                    </div>
                    <div className="text-3xl font-bold mb-1">{stat.value}</div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Card className="bg-primary text-primary-foreground">
              <CardContent className="p-6">
                <blockquote className="text-lg italic">
                  "Our mission is to empower innovators and creators by providing accessible, 
                  high-quality design and prototyping services that turn their visions into reality."
                </blockquote>
                <p className="mt-4 font-semibold">— Design Dreamz Studio Team</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
