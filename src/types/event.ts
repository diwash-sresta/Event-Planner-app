export interface Event {
  id: string;
  title: string;
  description: string;
  venue: string;
  date: Date;
  category?: string;
  organizer?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface EventFormData {
  title: string;
  description: string;
  venue: string;
  date: Date;
  category?: string;
  organizer?: string;
}