
import React from 'react';
import { SECTIONS } from '../constants';
import type { SectionId } from '../types';

interface SidebarProps {
  activeSection: SectionId;
  setActiveSection: (id: SectionId) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeSection, setActiveSection }) => {
  return (
    <aside className="w-64 bg-white border-r border-gray-200 p-4 flex-shrink-0">
      <div className="mb-8 pb-4 border-b border-gray-200">
        <h2 className="text-lg font-bold text-gray-800 text-center">NỘI DUNG BÀI HỌC</h2>
      </div>
      <nav>
        <ul>
          {SECTIONS.map((section) => (
            <li key={section.id} className="my-1">
              <button
                onClick={() => setActiveSection(section.id)}
                className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors duration-200 ${
                  activeSection === section.id
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'text-gray-600 hover:bg-blue-50 hover:text-blue-600'
                }`}
              >
                <section.icon className="w-5 h-5" />
                <span>{section.title}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;
