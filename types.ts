
export interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  tags: string[];
  link: string;
}

export interface Moment {
  id: number;
  title: string;
  description: string;
  image: string;
}

export interface Skill {
  name: string;
  category: 'Frontend' | 'Backend' | 'Language' | 'Tools';
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

// Fix: Added Message interface for DigitalTwin component to resolve import error
export interface Message {
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}
