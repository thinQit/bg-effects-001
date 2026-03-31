export interface NavItem {
  label: string;
  href: string;
}

export interface CtaLink {
  label: string;
  href: string;
}

export interface SectionBase {
  id: string;
  type: string;
  headline: string;
  subheadline: string;
  primaryCta?: CtaLink;
  secondaryCta?: CtaLink;
  content?: Record<string, unknown>;
}

export interface PageDefinition {
  path: string;
  name: string;
  sections: SectionBase[];
}

export interface SiteMeta {
  title: string;
  description: string;
}

export interface MenuItem {
  name: string;
  description: string;
  price: string;
  dietary?: string[];
}

export interface Testimonial {
  quote: string;
  name: string;
  title?: string;
  rating?: number;
}
