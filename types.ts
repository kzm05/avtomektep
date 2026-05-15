
export enum CourseCategory {
  A = 'Категория A',
  B = 'Категория B',
  C = 'Категория C',
  D = 'Категория D'
}

export interface Course {
  id: string;
  category: CourseCategory;
  title: string;
  description: string;
  price: number;
  duration: string;
  icon: string;
}

export interface Instructor {
  id: string;
  name: string;
  experience: number;
  specialization: CourseCategory[];
  photo: string;
  rating: number;
}

export interface Testimonial {
  id: string;
  author: string;
  text: string;
  date: string;
  rating: number;
}
