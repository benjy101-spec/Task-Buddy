export enum ViewState {
  HOME = 'HOME',
  SERVICE_DETAILS = 'SERVICE_DETAILS',
  AI_ASSISTANT = 'AI_ASSISTANT',
  BOOKING_CONFIRMATION = 'BOOKING_CONFIRMATION',
  PROFILE = 'PROFILE',
  TRACKING = 'TRACKING'
}

export interface ServiceCategory {
  id: string;
  name: string;
  icon: string;
  image: string;
  description: string;
  basePrice: number;
}

export interface UserLocation {
  latitude: number;
  longitude: number;
  address: string;
}

export interface Cleaner {
  id: string;
  name: string;
  rating: number;
  jobsCompleted: number;
  image: string;
  isSubscribed?: boolean;
  hourlyRate: number;
}

export interface BookingDraft {
  serviceId?: string;
  serviceName?: string;
  date?: Date;
  instructions?: string;
  estimatedCost?: number;
  cleanerId?: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model' | 'system';
  text: string;
  isFunctionCall?: boolean;
}