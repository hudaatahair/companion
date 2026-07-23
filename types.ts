export interface User {
  id: string;
  name: string;
  email: string;
  createdAt: string;
}

export interface Medication {
  id: string;
  userId: string;
  medicineName: string;
  dosage: string;
  time: string;
  completed: boolean;
  date: string; // YYYY-MM-DD
}

export interface Exercise {
  id: string;
  userId: string;
  exerciseName: string;
  completed: boolean;
  date: string; // YYYY-MM-DD
  isCustom?: boolean;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  content: string;
  timestamp: string;
}
