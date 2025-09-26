/**
 * CV API Interfaces for Cloudflare Workers Integration
 * 
 * These interfaces define the structure of responses from the Cloudflare Workers API
 * Base URL: https://api.d1.worker.{YOUR_DOMAIN}
 */

// Base response wrapper
export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
  timestamp: string;
}

// Version interface
export interface CvVersion {
  id: number;
  version: string;
  description: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CvVersionsResponse {
  versions: CvVersion[];
}

// Profile Section Interfaces
export interface ProfileData {
  id: number;
  name: string;
  title: string;
  email: string;
  portfolio?: string;
  linkedin: string;
  location: string;
  workAuth: string;
  availability: string;
  preference: string;
  summary: string;
  keyAchievements: string[];
  portfolioProject?: {
    title: string;
    url: string;
    period: string;
    description: string;
    architecturalHighlights: string[];
    technicalImplementation: string[];
    businessValue: string[];
  };
  professionalDifferentiators: string[];
}

// Technologies Section Interfaces
export interface TechnologyCategory {
  id: number;
  name: string;
  description?: string;
  technologies: Technology[];
}

export interface Technology {
  id: number;
  name: string;
  category: string;
  experienceYears: number;
  proficiencyLevel: 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';
  isCore: boolean;
  description?: string;
  projectsCount?: number;
}

export interface TechnologiesData {
  categories: TechnologyCategory[];
  coreSkills: Technology[];
  emergingSkills: Technology[];
  summary: {
    totalTechnologies: number;
    yearsOfExperience: number;
    coreCompetencies: string[];
  };
}

// Experience Section Interfaces
export interface Achievement {
  id: number;
  title: string;
  description: string;
  impact?: string;
  metrics?: string;
}

export interface AchievementCategory {
  id: number;
  title: string;
  achievements: Achievement[];
}

export interface Experience {
  id: number;
  company: string;
  location: string;
  period: string;
  startDate: string;
  endDate?: string;
  role: string;
  reporting?: string;
  description: string;
  categories: AchievementCategory[];
  technologies: string[];
  keyResponsibilities: string[];
  teamSize?: number;
  projectsDelivered?: number;
}

export interface ExperienceData {
  experiences: Experience[];
  summary: {
    totalYearsExperience: number;
    totalCompanies: number;
    keyIndustries: string[];
    leadershipRoles: number;
  };
}

// Education Section Interfaces
export interface Education {
  id: number;
  institution: string;
  location: string;
  degree: string;
  field: string;
  period: string;
  startDate: string;
  endDate: string;
  grade?: string;
  description?: string;
  achievements?: string[];
  relevantCoursework?: string[];
}

export interface Certification {
  id: number;
  name: string;
  issuer: string;
  issueDate: string;
  expiryDate?: string;
  credentialId?: string;
  credentialUrl?: string;
  description?: string;
}

export interface EducationData {
  education: Education[];
  certifications: Certification[];
  continuousLearning: {
    courses: {
      name: string;
      provider: string;
      completionDate: string;
      topics: string[];
    }[];
    conferences: {
      name: string;
      year: string;
      role: 'Attendee' | 'Speaker' | 'Organizer';
    }[];
  };
}

// Home Section Interfaces
export interface HomeData {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  ctaButtons: {
    text: string;
    route: string;
    type: 'primary' | 'secondary';
    ariaLabel: string;
  }[];
  featuredContent: {
    currentPosition: string;
    yearsExperience: number;
    keySkills: string[];
    availabilityStatus: string;
  };
  metrics?: {
    projectsCompleted: number;
    technologiesMastered: number;
    yearsExperience: number;
    teamSize: number;
  };
}

// Contact Section Interfaces
export interface ContactMethod {
  type: 'email' | 'linkedin' | 'github' | 'phone' | 'website';
  value: string;
  display: string;
  isPrimary: boolean;
  isPublic: boolean;
}

export interface ContactData {
  personalInfo: {
    name: string;
    title: string;
    location: string;
    timezone: string;
    availability: string;
  };
  contactMethods: ContactMethod[];
  preferences: {
    preferredContact: string[];
    workArrangement: string;
    noticePeriod: string;
    relocation: boolean;
  };
  socialProfiles: {
    platform: string;
    url: string;
    username: string;
    isPublic: boolean;
  }[];
}

// Achievements Section Interfaces
export interface KeyAchievement {
  id: number;
  title: string;
  description: string;
  category: 'Technical' | 'Leadership' | 'Business' | 'Innovation';
  impact: string;
  metrics?: {
    value: string;
    unit: string;
    context: string;
  };
  timeframe: string;
  technologies?: string[];
  company?: string;
}

export interface AchievementsData {
  keyAchievements: KeyAchievement[];
  summary: {
    totalAchievements: number;
    categoriesCount: number;
    impactHighlights: string[];
  };
  metrics: {
    performanceImprovements: number;
    systemsDelivered: number;
    usersImpacted: number;
    costSavings: string;
  };
}

// Loading States
export interface LoadingState {
  isLoading: boolean;
  error?: string;
  lastUpdated?: Date;
}

export interface SectionLoadingStates {
  profile: LoadingState;
  technologies: LoadingState;
  experience: LoadingState;
  education: LoadingState;
  contact: LoadingState;
  achievements: LoadingState;
  home: LoadingState;
}

// API Error Interfaces
export interface ApiError {
  code: string;
  message: string;
  details?: Record<string, unknown>;
  timestamp: string;
  path?: string;
}

export interface ApiErrorResponse {
  success: false;
  error: ApiError;
}

// Cache Interfaces
export interface CachedResponse<T> {
  data: T;
  timestamp: Date;
  ttl: number; // Time to live in milliseconds
}

export interface CacheConfig {
  defaultTtl: number;
  maxEntries: number;
  sectionSpecificTtl: {
    profile: number;
    technologies: number;
    experience: number;
    education: number;
    contact: number;
    achievements: number;
    home: number;
  };
}

// Request Configuration
export interface ApiRequestConfig {
  timeout: number;
  retryAttempts: number;
  retryDelay: number;
  enableCache: boolean;
  fallbackToLocal: boolean;
}

// Section Types for Type Safety
export type SectionType =  'profile' | 'technologies' | 'experience' | 'education' | 'contact' | 'achievements' | 'home';

// Generic Section Data Union Type
export type SectionData = 
  | ProfileData 
  | TechnologiesData 
  | ExperienceData 
  | EducationData 
  | ContactData 
  | AchievementsData
  | HomeData;

// API Endpoints Configuration
export interface ApiEndpoints {
  versions: string;
  sections: {
    profile: string;
    technologies: string;
    experience: string;
    education: string;
    contact: string;
    achievements: string;
    home: string;
  };
}

// Environment Configuration for API
export interface ApiEnvironmentConfig {
  baseUrl: string;
  endpoints: ApiEndpoints;
  requestConfig: ApiRequestConfig;
  cacheConfig: CacheConfig;
  fallbackEnabled: boolean;
  fallbackPath: string;
}