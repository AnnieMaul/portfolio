export type Project = {
  id: string;
  index: string;
  title: string;
  category: string;
  year: string;
  nda: boolean;
  summary: string;
  outcome: string;
  metrics: { value: string; label: string }[];
  tags: string[];
  size: "wide" | "narrow" | "standard";
};

export const projects: Project[] = [
  {
    id: "p01",
    index: "01",
    title: "Threat Intelligence Dashboard",
    category: "Product Design",
    year: "2024",
    nda: true,
    summary:
      "End-to-end redesign of the core SOC analyst dashboard. Led a team of 4 designers across discovery, information architecture, and delivery. The project involved deep collaboration with security engineers and customer success to map real analyst workflows.",
    outcome:
      "Shipped in Q2 2024. Became the primary interface for enterprise customers and was cited in renewal conversations as a key differentiator.",
    metrics: [
      { value: "62%", label: "Faster threat triage" },
      { value: "4.8/5", label: "Customer satisfaction" },
      { value: "3 mo", label: "Delivery timeline" },
    ],
    tags: ["Figma", "UX Research", "Prototyping", "Design System", "Usability Testing"],
    size: "wide",
  },
  {
    id: "p02",
    index: "02",
    title: "SecureUI Design System",
    category: "Design System",
    year: "2023",
    nda: false,
    summary:
      "Built the company's first unified design system from the ground up — 120+ components, full accessibility compliance (WCAG AA), and a Figma-to-code handoff workflow that cut design-to-dev friction significantly.",
    outcome:
      "Adopted across 3 product teams within 2 months of launch. Now the source of truth for all product surfaces.",
    metrics: [
      { value: "120+", label: "Components shipped" },
      { value: "35%", label: "Dev time saved" },
      { value: "3", label: "Teams onboarded" },
    ],
    tags: ["Design Tokens", "Storybook", "WCAG AA", "Component Library", "Documentation"],
    size: "narrow",
  },
  {
    id: "p03",
    index: "03",
    title: "B2B Onboarding Overhaul",
    category: "UX Research",
    year: "2024",
    nda: true,
    summary:
      "Uncovered critical activation drop-off through 22 user interviews and session recordings. Directed a redesign of the full onboarding flow — from sign-up through first value moment.",
    outcome:
      "41% increase in activation rate within 6 weeks of launch. Reduced time-to-value from 3 days to under 4 hours.",
    metrics: [
      { value: "+41%", label: "Activation rate" },
      { value: "4h", label: "Time-to-value" },
    ],
    tags: ["User Research", "Journey Mapping", "A/B Testing", "Activation"],
    size: "standard",
  },
  {
    id: "p04",
    index: "04",
    title: "Product Visual Identity Refresh",
    category: "Brand & Visual",
    year: "2023",
    nda: false,
    summary:
      "Partnered with marketing to evolve the product's visual language — new icon set, illustration system, and a suite of in-product empty states that transformed error and zero-data moments into branded experiences.",
    outcome:
      "Rolled out across all product touchpoints in Q4 2023. Mentioned positively in G2 and Capterra reviews as a reason customers found the product 'easy and trustworthy.'",
    metrics: [
      { value: "200+", label: "Icons created" },
      { value: "40+", label: "Illustrations" },
    ],
    tags: ["Icon System", "Illustration", "Brand Guidelines", "Empty States"],
    size: "standard",
  },
  {
    id: "p05",
    index: "05",
    title: "Design Operations Framework",
    category: "Leadership & Strategy",
    year: "2022",
    nda: true,
    summary:
      "Established design ops infrastructure for a rapidly scaling team — rituals, tooling, QA processes, delivery cadence, and a career progression framework. Scaled the team from 2 to 8 designers.",
    outcome:
      "Design team now operates with predictable delivery cadence. Zero missed sprint commitments in the 12 months following rollout.",
    metrics: [
      { value: "4×", label: "Team growth" },
      { value: "0", label: "Missed sprint commitments" },
    ],
    tags: ["DesignOps", "Team Building", "Processes", "Career Framework"],
    size: "standard",
  },
];
