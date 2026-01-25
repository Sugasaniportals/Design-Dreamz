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

// New Portfolio Assets
import img1 from "@assets/WhatsApp_Image_2026-01-25_at_11.22.03_PM_(3)_1769365337404.jpeg";
import img2 from "@assets/WhatsApp_Image_2026-01-25_at_11.22.03_PM_(4)_1769365337405.jpeg";
import img3 from "@assets/WhatsApp_Image_2026-01-25_at_11.22.03_PM_1769365337406.jpeg";
import img4 from "@assets/WhatsApp_Image_2026-01-25_at_11.22.00_PM_(1)_1769365364196.jpeg";
import img5 from "@assets/WhatsApp_Image_2026-01-25_at_11.22.00_PM_(2)_1769365364197.jpeg";
import img6 from "@assets/WhatsApp_Image_2026-01-25_at_11.22.00_PM_(3)_1769365364197.jpeg";
import img7 from "@assets/WhatsApp_Image_2026-01-25_at_11.22.00_PM_1769365364198.jpeg";
import img8 from "@assets/WhatsApp_Image_2026-01-25_at_11.22.01_PM_(1)_1769365364198.jpeg";
import img9 from "@assets/WhatsApp_Image_2026-01-25_at_11.22.01_PM_(2)_1769365364198.jpeg";
import img10 from "@assets/WhatsApp_Image_2026-01-25_at_11.22.01_PM_(3)_1769365364199.jpeg";
import img11 from "@assets/WhatsApp_Image_2026-01-25_at_11.22.01_PM_(4)_1769365364199.jpeg";
import img12 from "@assets/WhatsApp_Image_2026-01-25_at_11.22.01_PM_(5)_1769365364200.jpeg";
import img13 from "@assets/WhatsApp_Image_2026-01-25_at_11.22.01_PM_(6)_1769365364200.jpeg";
import img14 from "@assets/WhatsApp_Image_2026-01-25_at_11.22.01_PM_1769365364201.jpeg";
import img15 from "@assets/WhatsApp_Image_2026-01-25_at_11.22.02_PM_(1)_1769365364201.jpeg";
import img16 from "@assets/WhatsApp_Image_2026-01-25_at_11.22.02_PM_(2)_1769365364201.jpeg";
import img17 from "@assets/WhatsApp_Image_2026-01-25_at_11.22.02_PM_(3)_1769365364202.jpeg";
import img18 from "@assets/WhatsApp_Image_2026-01-25_at_11.22.02_PM_1769365364202.jpeg";
import img19 from "@assets/WhatsApp_Image_2026-01-25_at_11.21.59_PM_(1)_1769365388187.jpeg";
import img20 from "@assets/WhatsApp_Image_2026-01-25_at_11.21.59_PM_1769365388188.jpeg";
import img21 from "@assets/WhatsApp_Image_2026-01-25_at_11.22.03_PM_(3)_1769365337404.jpeg";

interface PortfolioItem {
  id: number;
  title: string;
  category: string;
  image: string;
  description: string;
}

// Re-using categories but mapping them to images
const portfolioItems: PortfolioItem[] = [
  {
    id: 1,
    title: "Custom 3D Printed Keychains",
    category: "3D Print",
    image: img1,
    description: "Personalized 3D printed keychains with embossed names and vibrant colors.",
  },
  {
    id: 2,
    title: "Organic Phone Stand",
    category: "Product Design",
    image: img2,
    description: "Sleek, ergonomically designed phone stand with a modern aesthetic.",
  },
  {
    id: 3,
    title: "Architectural Layout Models",
    category: "CAD Model",
    image: img3,
    description: "Detailed 3D printed floor plans for architectural visualization.",
  },
  {
    id: 4,
    title: "Modern Home Miniatures",
    category: "CAD Model",
    image: img4,
    description: "High-fidelity 3D printed architectural miniatures showing interior layouts.",
  },
  {
    id: 5,
    title: "Design Studio Showcase",
    category: "Product Design",
    image: img5,
    description: "A showcase of our 3D printing and design studio workspace.",
  },
  {
    id: 6,
    title: "Mechanical Tool Collection",
    category: "3D Print",
    image: img6,
    description: "Functional 3D printed mechanical tools and assembly components.",
  },
  {
    id: 7,
    title: "Parametric Lighting Design",
    category: "Product Design",
    image: img7,
    description: "Custom designed lamp shades with intricate parametric patterns.",
  },
  {
    id: 8,
    title: "Desktop Sculpture Collection",
    category: "3D Print",
    image: img8,
    description: "Artistic desktop sculptures featuring complex organic geometries.",
  },
  {
    id: 9,
    title: "Modular Storage Solutions",
    category: "Product Design",
    image: img9,
    description: "Custom designed modular storage units for office and home use.",
  },
  {
    id: 10,
    title: "Decorative Lattice Vases",
    category: "Product Design",
    image: img10,
    description: "Elegant vases featuring complex lattice structures for unique interior decor.",
  },
  {
    id: 11,
    title: "Custom Automotive Interior",
    category: "CAD Model",
    image: img11,
    description: "Detailed CAD design for automotive interior customization.",
  },
  {
    id: 12,
    title: "Lord Ganesha Sculpture",
    category: "3D Print",
    image: img12,
    description: "Highly detailed 3D printed spiritual sculpture.",
  },
  {
    id: 13,
    title: "Artistic Goddess Saraswati",
    category: "3D Print",
    image: img13,
    description: "Precision printed artistic representation of Goddess Saraswati.",
  },
  {
    id: 14,
    title: "Lord Shiva Meditation Statue",
    category: "3D Print",
    image: img14,
    description: "Detailed spiritual statue printed with high precision.",
  },
  {
    id: 15,
    title: "Vehicle Interior Component",
    category: "Product Design",
    image: img15,
    description: "Custom designed interior component for specific automotive applications.",
  },
  {
    id: 16,
    title: "Lord Shiva Figurine",
    category: "3D Print",
    image: img16,
    description: "Intricately detailed 3D printed spiritual figurine.",
  },
  {
    id: 17,
    title: "Engineering Part Showcase",
    category: "CAD Model",
    image: img17,
    description: "Collection of precision-engineered mechanical parts designed in CAD.",
  },
  {
    id: 18,
    title: "Advanced Automotive Dashboard",
    category: "CAD Model",
    image: img18,
    description: "Complex dashboard design for high-end vehicle concepts.",
  },
  {
    id: 19,
    title: "Vehicle Cup Holder Insert",
    category: "3D Print",
    image: img19,
    description: "Custom-fitted cup holder insert for automotive interior optimization.",
  },
  {
    id: 20,
    title: "Industrial Part Prototypes",
    category: "CAD Model",
    image: img20,
    description: "High-precision CAD models for industrial part prototyping.",
  }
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
