export const projectTypes = [
  { value: "New home", hint: "A house or villa on a plot" },
  { value: "Interior design", hint: "Rooms, lighting and finishes" },
  { value: "Commercial space", hint: "A shop, office or showroom" },
  { value: "Renovation or extension", hint: "Change or add to a building" },
  { value: "Building materials", hint: "Guidance on finishes" },
  { value: "Not sure yet", hint: "Talk it through first" },
] as const;

export const stages = [
  "I own a plot",
  "I have drawings",
  "The building already exists",
  "Just exploring",
] as const;

export const budgets = [
  "Prefer to discuss",
  "Under ₹10 lakh",
  "₹10 to 25 lakh",
  "₹25 to 50 lakh",
  "₹50 lakh to 1 crore",
  "Over ₹1 crore",
] as const;

export const timelines = [
  "Within 3 months",
  "3 to 6 months",
  "6 to 12 months",
  "Flexible",
] as const;

export const typeKeys: Record<string, (typeof projectTypes)[number]["value"]> = {
  architecture: "New home",
  interiors: "Interior design",
  construction: "Renovation or extension",
  materials: "Building materials",
  commercial: "Commercial space",
};

export const limits = {
  name: 100,
  phone: 30,
  email: 254,
  projectType: 60,
  stage: 60,
  location: 150,
  area: 40,
  budget: 60,
  timeline: 60,
  notes: 3000,
} as const;
