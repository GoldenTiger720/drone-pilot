export type UserRole = 'admin' | 'drone_pilot' | 'civil_defense';

export type UserStatus = 'hidden' | 'pending' | 'verified' | 'not_verified';

export type FlightRequestStatus = 'pending' | 'in_progress' | 'completed' | 'cancelled';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  status: UserStatus;
  avatar?: string;
  phone: string;
  state: string;
  city: string;
  createdAt: Date;
  updatedAt: Date;
  lastLogin?: Date;
  ipAddress?: string;
}

export interface DronePilot extends User {
  role: 'drone_pilot';
  equipment: Equipment[];
  completedRequests: FlightRequest[];
  certifications: string[];
  experience: string;
  availability: {
    state: string;
    city: string;
    observations?: string;
  };
}

export interface CivilDefense extends User {
  role: 'civil_defense';
  organization: string;
  position: string;
  requestedFlights: FlightRequest[];
  availability: {
    state: string;
    city: string;
    observations?: string;
  };
}

export interface Equipment {
  id: string;
  ownerId: string;
  type: string;
  manufacturer: string;
  model: string;
  status: UserStatus;
  capabilities: string[];
  registrationNumber?: string;
  lastMaintenance?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface FlightRequest {
  id: string;
  requesterId: string;
  requester: CivilDefense;
  pilotId?: string;
  pilot?: DronePilot;
  status: FlightRequestStatus;
  title: string;
  description: string;
  location: {
    state: string;
    city: string;
    address?: string;
    coordinates?: {
      lat: number;
      lng: number;
    };
  };
  requestType: string;
  urgency: 'low' | 'medium' | 'high' | 'critical';
  requiredCapabilities: string[];
  scheduledDate?: Date;
  completedDate?: Date;
  observations?: string;
  messages: ChatMessage[];
  evaluation?: Evaluation;
  createdAt: Date;
  updatedAt: Date;
}

export interface ChatMessage {
  id: string;
  flightRequestId: string;
  senderId: string;
  senderName: string;
  senderRole: UserRole;
  message: string;
  timestamp: Date;
  read: boolean;
}

export interface Evaluation {
  id: string;
  flightRequestId: string;
  pilotRating: number;
  pilotComments: string;
  civilDefenseRating: number;
  civilDefenseComments: string;
  pilotSubmittedAt?: Date;
  civilDefenseSubmittedAt?: Date;
  questions: EvaluationQuestion[];
}

export interface EvaluationQuestion {
  id: string;
  question: string;
  answer: string;
  rating?: number;
}

export interface AdminLog {
  id: string;
  adminId: string;
  adminName: string;
  action: string;
  targetType: 'user' | 'equipment' | 'flight_request';
  targetId: string;
  changes: Record<string, any>;
  ipAddress: string;
  timestamp: Date;
}

export interface DashboardStats {
  totalUsers: number;
  activePilots: number;
  activeCivilDefense: number;
  pendingRequests: number;
  completedRequests: number;
  totalEquipment: number;
  pendingVerifications: number;
  averageRating: number;
}
