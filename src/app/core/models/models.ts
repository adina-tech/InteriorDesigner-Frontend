export interface Category {
  categoryId: number;
  name: string;
  categoryType: 'Project' | 'Simulation';
  displayOrder: number;
}

export interface ProjectImage {
  imageId: number;
  imageUrl: string;
  altText?: string;
  displayOrder: number;
}

export interface ProjectCredit {
  roleName: string;
  supplierName: string;
}

export interface Project {
  projectId: number;
  title: string;
  slug: string;
  shortDescription: string;
  fullDescription: string;
  categoryId: number;
  categoryName: string;
  coverImageUrl: string;
  isFeatured: boolean;
  images: ProjectImage[];
  credits: ProjectCredit[];
}

export interface SimulationImage {
  imageId: number;
  imageUrl: string;
  displayOrder: number;
}

export interface Simulation {
  simulationId: number;
  title: string;
  slug: string;
  description: string;
  categoryName: string;
  coverImageUrl: string;
  images: SimulationImage[];
}

export interface Testimonial {
  testimonialId: number;
  clientName: string;
  clientRoleOrCity: string;
  content: string;
  clientImageUrl?: string;
  linkedProjectId?: number;
}

export interface SiteSettings {
  phone: string;
  whatsapp: string;
  email: string;
  facebook: string;
  instagram: string;
  heroTitle: string;
  heroSubtitle: string;
  aboutText: string;
  popupText: string;
}

export interface ContactLead {
  fullName: string;
  phone: string;
  email: string;
  reason?: string;
  message?: string;
  source: 'ContactForm' | 'Popup';
  upgradeTarget?: string;
}

export interface LoginRequest {
  userName: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  fullName: string;
  email: string;
  expiresAt: string;
}
