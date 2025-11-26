export interface Student {
  id: number;
  name: string;
  course: number;
  age: number;
}

export interface OptionalStudent extends Partial<Student> {
  name?: string;
  age?: number;
}
