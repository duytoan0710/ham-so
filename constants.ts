import type { Section } from './types';
import { ScrollIcon, BookOpenIcon, ChartBarIcon, ScaleIcon, BeakerIcon, PuzzleIcon, CheckCircleIcon, DocumentTextIcon, ExperimentIcon, LightBulbIcon } from './components/Icons';

export const SECTIONS: Section[] = [
  {
    id: 'origin',
    title: 'Hồi 1: Nguồn Cội',
    icon: ScrollIcon,
  },
  {
    id: 'intro',
    title: 'Hồi 2: Mục tiêu',
    icon: BookOpenIcon,
  },
  {
    id: 'asymptotes',
    title: 'Hồi 3: Tiệm cận',
    icon: ChartBarIcon,
  },
  {
    id: 'schema',
    title: 'Hồi 4: Sơ đồ khảo sát',
    icon: DocumentTextIcon,
  },
  {
    id: 'symmetry',
    title: 'Hồi 5: Tính đối xứng',
    icon: BeakerIcon,
  },
  {
    id: 'survey',
    title: 'Hồi 6: Các dạng bài tập',
    icon: ScaleIcon,
  },
  {
    id: 'quiz',
    title: 'Hồi 7: Vùng thử thách',
    icon: PuzzleIcon,
  },
  {
    id: 'virtual_lab',
    title: 'Hồi 8: Mô phỏng',
    icon: ExperimentIcon,
  },
  {
    id: 'applications',
    title: 'Hồi 9: Ứng dụng',
    icon: LightBulbIcon,
  },
  {
    id: 'summary',
    title: 'Hồi kết: Tổng kết',
    icon: CheckCircleIcon,
  },
];