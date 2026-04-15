export interface Benefit {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface Testimonial {
  id: string;
  name: string;
  text: string;
  result: string;
  avatar?: string;
}

export interface Module {
  id: string;
  title: string;
  description: string;
}

export interface Course {
  name: string;
  description: string;
  price: number;
  benefits: Benefit[];
  modules: Module[];
}

export type CTAType = 'purchase' | 'direct' | 'call';

export interface CTA {
  text: string;
  link: string;
  type: CTAType;
}
