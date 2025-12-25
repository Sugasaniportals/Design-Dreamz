import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { X } from "lucide-react";
import productDesign from "@assets/generated_images/product_design_portfolio_piece.png";
import prototypes from "@assets/generated_images/3d_printed_prototypes.png";
import cadModel from "@assets/generated_images/cad_wireframe_model.png";
import plasticDesign from "@assets/generated_images/plastic_enclosure_design.png";

interface PortfolioItem {
  id: number;
  title: string;
  category: string;
  image: string;
  description: string;
}

// todo: remove mock functionality
const portfolioItems: PortfolioItem[] = [
  {
    id: 1,
    title: "Consumer Electronics Enclosure",
    category: "Product Design",
    //image: productDesign,
    image:"/images/product_design_portfolio_piece.png",
    description: "Precision-engineered enclosure design for a consumer electronics device, featuring ergonomic form factor and optimized manufacturing considerations.",
  },
  {
    id: 2,
    title: "Mechanical Prototypes Collection",
    category: "3D Print",
    //image: prototypes,
    image:"/images/3d_printed_prototypes.png",
    description: "High-quality 3D printed prototypes showcasing various mechanical components and geometric designs for functional testing.",
  },
  {
    id: 3,
    title: "Architectural CAD Model",
    category: "CAD Model",
    //image: cadModel,
    image:"/images/cad_wireframe_model.png",
    description: "Detailed wireframe CAD model demonstrating technical precision and complex structural visualization capabilities.",
  },
  {
    id: 4,
    title: "Electronic Device Housing",
    category: "Product Design",
    //image: plasticDesign,
    image:"/images/plastic_enclosure_design.png",
    description: "Modern plastic enclosure design featuring smooth curves and precision injection molding specifications for mass production.",
  },
];

const categories = ["All", "Product Design", "CAD Model", "3D Print"];

export function PortfolioSection() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);

  const filteredItems = selectedCategory === "All"
    ? portfolioItems
    : portfolioItems.filter((item) => item.category === selectedCategory);

  return (
    <section
      id="portfolio"
      className="py-20 px-4 sm:px-6 lg:px-8 bg-background"
      data-testid="section-portfolio"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Our Portfolio</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Explore our collection of product designs, CAD models, and 3D printed prototypes
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              onClick={() => setSelectedCategory(category)}
              data-testid={`button-filter-${category.toLowerCase().replace(" ", "-")}`}
            >
              {category}
            </Button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
          {filteredItems.map((item) => (
            <Card
              key={item.id}
              className="group overflow-hidden cursor-pointer hover-elevate"
              onClick={() => setSelectedItem(item)}
              data-testid={`card-portfolio-${item.id}`}
            >
              <CardContent className="p-0 relative">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <Badge className="w-fit mb-2" variant="secondary">
                    {item.category}
                  </Badge>
                  <h3 className="text-xl font-semibold text-white">{item.title}</h3>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      <Dialog open={!!selectedItem} onOpenChange={() => setSelectedItem(null)}>
        <DialogContent className="max-w-3xl">
          <DialogHeader className="flex flex-row items-center justify-between gap-4">
            <DialogTitle>{selectedItem?.title}</DialogTitle>
          </DialogHeader>
          {selectedItem && (
            <div className="space-y-4">
              <img
                src={selectedItem.image}
                alt={selectedItem.title}
                className="w-full h-auto rounded-md"
              />
              <Badge>{selectedItem.category}</Badge>
              <p className="text-muted-foreground">{selectedItem.description}</p>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
