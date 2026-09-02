import { withBasePath } from "@/lib/routing";

export type MarketingVisual = {
  src: string;
  alt: string;
  label?: string;
  objectPosition?: string;
};

const imagePath = (name: string) => withBasePath(`/images/${name}`);

const genericIndustryVisual: MarketingVisual = {
  src: imagePath("signy-industries.webp"),
  alt: "Professionals working together around a digital signing experience",
};

const genericWorkflowVisual: MarketingVisual = {
  src: imagePath("signy-workflow.webp"),
  alt: "A connected document-signing workflow",
};

export const industryVisuals: Record<string, MarketingVisual> = {
  banking: {
    src: imagePath("signy-banking.webp"),
    alt: "A customer completing a digital signature with a banking professional",
  },
  healthcare: {
    src: imagePath("signy-healthcare.webp"),
    alt: "A patient signing a digital consent form with a nurse",
  },
  government: {
    src: imagePath("signy-signing-desk.webp"),
    alt: "An in-person digital signing interaction at a staffed service desk",
  },
  insurance: genericIndustryVisual,
  education: genericIndustryVisual,
  "professional-services": {
    src: imagePath("signy-professional-services.webp"),
    alt: "A professional reviewing a digitally signed agreement with a client",
  },
};

export const useCaseVisuals: Record<string, MarketingVisual> = {
  "customer-onboarding": industryVisuals.banking,
  "consent-acknowledgements": industryVisuals.healthcare,
  "agreements-approvals": industryVisuals["professional-services"],
  "branch-counter-signing": industryVisuals.government,
  "service-confirmation": {
    src: imagePath("signy-service-confirmation.webp"),
    alt: "A customer signing digitally while receiving a delivery at the door",
  },
};

export const homeHeroSlides: Array<MarketingVisual & { label: string }> = [
  {
    ...industryVisuals["professional-services"],
    label: "Professional services",
    objectPosition: "center 58%",
  },
  { ...industryVisuals.banking, label: "Banking" },
  { ...industryVisuals.healthcare, label: "Healthcare" },
  { ...industryVisuals.government, label: "Service desk signing" },
];

export function getIndustryVisual(slug: string) {
  return industryVisuals[slug] ?? genericIndustryVisual;
}

export function getUseCaseVisual(slug: string) {
  return useCaseVisuals[slug] ?? genericWorkflowVisual;
}
