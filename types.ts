
export type Language = 'en' | 'zh';

export enum Category {
  PHYSIOLOGY = 'Physiology',
  AESTHETICS = 'Aesthetics',
  TRAINING = 'Training',
  NUTRITION = 'Nutrition',
  WELLNESS = 'Wellness',
  ADVICE = 'Advice',
  SETTINGS = 'Settings'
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
  infographic?: string;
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
  energy: string;
  symptoms: string;
}

export type FitnessGoal = 'health' | 'strength' | 'composition' | 'endurance' | 'flexibility';

export interface UserProfile {
  ageRange: 'under40' | 'over40';
  cycleStatus: 'regular' | 'irregular' | 'menopause' | 'pregnancy' | 'pcos';
  currentPhase: 'menstruation' | 'follicular' | 'ovulation' | 'luteal' | 'unknown';
  goals: FitnessGoal[];
  fitnessLevel: 'beginner' | 'intermediate' | 'advanced';
  diet: 'omnivore' | 'vegetarian' | 'vegan';
  cuisine: string[];
  otherCuisine?: string; // Added for custom cuisine input
  height?: number; // cm
  weight?: number; // kg
  bodyFat?: number; // percentage (optional)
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
