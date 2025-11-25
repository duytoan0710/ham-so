import React from 'react';
import type { SectionId } from '../types';
import SectionOrigin from './content/SectionOrigin';
import SectionIntro from './content/SectionIntro';
import SectionAsymptotes from './content/SectionAsymptotes';
import SectionSchema from './content/SectionSchema';
import SectionSurvey from './content/SectionSurvey';
import SectionSymmetry from './content/SectionSymmetry';
import SectionQuiz from './content/SectionQuiz';
import SectionVirtualLab from './content/SectionVirtualLab';
import SectionSummary from './content/SectionSummary';
import SectionApplications from './content/SectionApplications';


interface ContentDisplayProps {
  activeSection: SectionId;
}

const ContentDisplay: React.FC<ContentDisplayProps> = ({ activeSection }) => {
  const renderSection = () => {
    switch (activeSection) {
      case 'origin':
        return <SectionOrigin />;
      case 'intro':
        return <SectionIntro />;
      case 'asymptotes':
        return <SectionAsymptotes />;
      case 'schema':
          return <SectionSchema />;
      case 'survey':
        return <SectionSurvey />;
      case 'symmetry':
        return <SectionSymmetry />;
      case 'quiz':
        return <SectionQuiz />;
      case 'virtual_lab':
        return <SectionVirtualLab />;
      case 'applications':
        return <SectionApplications />;
      case 'summary':
        return <SectionSummary />;
      default:
        return <div>Select a section</div>;
    }
  };

  return <div className="max-w-4xl">{renderSection()}</div>;
};

const SectionHeader: React.FC<{title: string, subtitle: string}> = ({title, subtitle}) => (
    <div className="mb-12">
        <h2 className="text-4xl font-bold text-gray-800 mb-2">{title}</h2>
        <p className="text-lg text-gray-500">{subtitle}</p>
    </div>
);

const SectionSubHeader: React.FC<{title: string}> = ({title}) => (
    <h2 className="text-3xl font-bold text-blue-600 mt-12 mb-6 border-l-4 border-blue-600 pl-4">{title}</h2>
);


export { SectionHeader, SectionSubHeader };
export default ContentDisplay;