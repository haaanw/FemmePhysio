export type Language = 'en' | 'zh';

export enum Category {
  PHYSIOLOGY = 'Physiology',
  TRAINING = 'Training',
  NUTRITION = 'Nutrition',
  WELLNESS = 'Wellness',
  LIFESPAN = 'Lifespan',
  ADVICE = 'Advice'
}

export interface ContentSection {
  id: string;
  title: string;
  category: Category;
  guidelines: string[];
  summary: string;
  myth: {
    common: string;
    reality: string;
  };
  details: string[];
  actionable: string;
  deepDive: string;
  references: string[];
  color: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export interface CyclePhase {
  name: string;
  days: string;
  hormones: string;
  focus: string;
  nutrition: string;
}

export interface UserProfile {
  ageRange: 'under40' | 'over40';
  goal: 'health' | 'strength' | 'composition';
}

export interface PlanTemplate {
  id: string;
  title: string;
  description: string;
  workoutFocus: string[];
  nutritionFocus: string[];
}

export interface FoodItem {
  name: string;
  reason: string;
}

export interface FoodGuideData {
  eat: FoodItem[];
  avoid: FoodItem[];
}