export type Course = {
  id: number;
  code: string;
  name: string;
  semester: string;
  credits: number;
  status: 'planned' | 'in_progress' | 'completed' | 'dropped';
  grade: string | null;
};

export type Assignment = {
  id: number;
  courseId: number;
  title: string;
  dueAt: string;
  weightPercent: number | null;
  scorePercent: number | null;
  completed: boolean;
};
