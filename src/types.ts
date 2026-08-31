export interface Job {
  role: string;
  company: string;
  duration: string;
  highlights: string[];
}

export interface Education {
  degree: string;
  school: string;
  duration: string;
  details: string;
  gpa: string;
  coursework: string[];
}

export interface Project {
  title: string;
  url?: string;
  duration: string;
  highlights: string[];
  tech: string[];
}

export interface Certificate {
  name: string;
  url?: string;
}

export interface Publication {
  title: string;
  date: string;
  highlights: string[];
}
