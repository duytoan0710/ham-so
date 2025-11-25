import type React from 'react';

export type SectionId = 
  | 'origin'
  | 'intro'
  | 'asymptotes'
  | 'schema'
  | 'survey'
  | 'symmetry'
  | 'quiz'
  | 'virtual_lab'
  | 'applications'
  | 'summary';

export interface Section {
  id: SectionId;
  title: string;
  icon: React.FC<{ className?: string }>;
}