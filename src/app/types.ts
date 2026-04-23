export type ProjectCategory = 'Clima' | 'Energia' | 'Água' | 'Resíduos';

export interface Project {
  id: string;
  name: string;
  school: string;
  group: string;
  category: ProjectCategory;
  thumbnail: string;
  description: string;
  objectives: string[];
  impact: string;
  members: string[];
}
