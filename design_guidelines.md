# Design Guidelines for Design Dreamz Studio

## Design Approach

**Selected Approach:** Hybrid Reference-Based
- Primary inspiration: Behance (creative portfolio showcase) + Figma (interactive tool interface) + Linear (clean typography and spacing)
- This approach balances portfolio presentation with interactive functionality
- Emphasizes visual craftsmanship while maintaining tool usability

## Typography System

**Font Selection:**
- Primary: Inter (headers, UI elements) - modern, technical precision
- Secondary: Space Grotesk (hero headlines) - distinctive, design-forward
- Body: Inter (readability, consistent with UI)

**Hierarchy:**
- Hero Headline: 4xl to 6xl, bold weight, tracking tight
- Section Headers: 3xl to 4xl, semibold
- Subsection Titles: xl to 2xl, medium weight
- Body Text: base to lg, regular weight
- UI Labels: sm to base, medium weight
- Captions: sm, regular weight

## Layout System

**Spacing Primitives:** Use Tailwind units of 4, 6, 8, 12, 16, 20, 24 for consistency
- Section vertical padding: py-20 (desktop), py-12 (mobile)
- Component spacing: gap-8 for grids, gap-6 for cards
- Content max-width: max-w-7xl for full sections, max-w-4xl for content blocks

**Grid Strategy:**
- Hero: Single column, centered content with full-width background
- Services: 3-column grid (lg), 2-column (md), 1-column (mobile)
- Portfolio Gallery: Masonry-style 3-column grid showcasing design work
- Interactive Tool: Full-width canvas with side panel for controls

## Component Library

### Navigation
- Fixed header with logo left, navigation center/right
- Transparent overlay on hero, solid background on scroll
- Mobile: Hamburger menu with slide-in drawer
- Include: Home, Services, Design Studio, Portfolio, About, Contact

### Hero Section
- Full viewport height (90vh minimum)
- Large hero image: Abstract 3D rendering showcasing geometric shapes, layers, and technical precision (represents 3D printing/CAD work)
- Custom logo (SVG): Geometric "DD" monogram integrated with 3D cube wireframe element, clean lines suggesting both drafting and dimensional printing
- Headline: "Dreams → Reality through Technology"
- Subheadline: Brief description of services (1-2 lines)
- Dual CTA buttons: "Explore Design Studio" (primary), "View Our Work" (secondary) with backdrop-blur-md backgrounds

### Services Section
- 3-column card grid layout
- Each card includes:
  - Icon (Font Awesome or Heroicons for CAD, 3D printer, training symbols)
  - Service title (bold, lg text)
  - 2-3 sentence description
  - Subtle hover elevation effect
- Services: Product & Plastic Design | CAD Prototypes | Custom 3D Prints | Student Projects | CAD Training

### Interactive Design Studio
- **Layout:** Canvas area (70% width) + Control panel sidebar (30% width)
- **Canvas:** Full drawing area with grid overlay option, zoom controls
- **Control Panel Sections:**
  - Drawing Tools: Pencil, line, rectangle, circle, polygon buttons
  - Text Tool: Add text with font size selector
  - Color Palette: Swatches + custom color picker
  - Layers Panel: Simple layer list with visibility toggles
  - Template Gallery: Pre-made templates as thumbnail grid
  - Export: Save as PNG/SVG buttons
- **Visual Treatment:** Clean tool icons, minimal borders, grouped tool sections with subtle dividers
- **Template Cards:** 2-column grid of customizable design templates with preview images

### Portfolio Gallery
- Masonry grid layout (3 columns desktop, 2 tablet, 1 mobile)
- Project cards with:
  - Featured image of design/3D print work
  - Project title overlay on hover
  - Category tag (Product Design, 3D Print, Prototype)
- Lightbox modal for expanded view with project details
- Filter buttons above grid: All, Product Design, CAD Models, 3D Prints, Student Work

### About Section
- 2-column layout: Text content (60%) + Team/studio image (40%)
- Studio image: Workshop/office space showing 3D printers and design workstations
- Mission statement emphasizing technology-driven design transformation
- Key statistics: Years experience, projects completed, students trained
- Expertise badges: CAD Software proficiency, 3D Printing Technologies, Design Consulting

### Contact Section
- Split layout: Contact form (50%) + Information panel (50%)
- **Form fields:** Name, Email, Phone, Service Interest (dropdown), Project Description (textarea), File Upload for design briefs
- **Info Panel:**
  - Business hours and response time
  - Email and phone contact
  - Location/studio address
  - Social media links (Instagram, LinkedIn)
  - "Ready to bring your design to life?" callout

### Footer
- 3-column layout: About snippet, Quick Links, Newsletter signup
- Social icons
- Copyright and professional credentials
- Trust indicator: "Serving [City] designers since [Year]"

## Images Required

1. **Hero Background:** Abstract 3D geometric rendering with layered shapes, technical wireframes, suggesting precision and innovation
2. **Services Icons:** Use Heroicons or Font Awesome (cube for 3D printing, pencil-ruler for design, graduation cap for training)
3. **Portfolio Gallery:** 9-12 project images showing product designs, CAD models, finished 3D prints, prototypes
4. **About Section:** Studio workspace photo with 3D printers and design equipment
5. **Template Thumbnails:** 6-8 pre-made design template previews for the interactive studio

## Interaction Patterns

- Smooth scroll navigation between sections
- Portfolio hover: Subtle scale + overlay appearance
- Interactive canvas: Real-time drawing feedback with smooth brush strokes
- Form validation: Inline error messages
- Mobile: Touch-optimized drawing tools with larger hit areas
- Loading states for design saves/exports

## Accessibility

- Semantic HTML structure throughout
- ARIA labels for interactive drawing tools
- Keyboard navigation for all design studio controls
- Form labels and error announcements
- Sufficient contrast ratios for all text
- Alt text for all portfolio images describing the design work

## Responsive Breakpoints

- Mobile: < 768px (stacked layouts, full-width cards)
- Tablet: 768px - 1024px (2-column grids)
- Desktop: > 1024px (3-column grids, sidebar layouts)
- Interactive Studio: Vertical stack on mobile (canvas above controls)