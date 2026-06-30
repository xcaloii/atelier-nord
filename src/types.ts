export interface Stat {
  value: string;
  label: string;
}

export interface CaseStudy {
  name: string;
  category: string;
  year: string;
  /** Tailwind gradient classes for the generated thumbnail. */
  gradient: string;
}

export interface Service {
  index: string;
  title: string;
  description: string;
  tags: string[];
}
