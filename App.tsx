
import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import ContentDisplay from './components/ContentDisplay';
import { SECTIONS } from './constants';
import type { SectionId } from './types';

function App() {
  const [activeSection, setActiveSection] = useState<SectionId>(SECTIONS[0].id);

  return (
    <div className="flex h-screen bg-gray-50 font-sans text-gray-800">
      <Sidebar activeSection={activeSection} setActiveSection={setActiveSection} />
      <main className="flex-1 overflow-y-auto">
        <div className="p-4 md:p-8 lg:p-12">
            <div className="mb-12">
                <h1 className="text-6xl font-extrabold text-[#1E3A8A]">Khảo sát và vẽ đồ thị hàm số</h1>
                <p className="mt-4 text-lg text-gray-600">
                    Không chỉ là vẽ đường cong, mà là khám phá ngôn ngữ hình học của sự <span className="text-blue-600 font-medium">thay đổi</span>, giải quyết bài toán <span className="text-blue-600 font-medium">tối ưu hóa</span>, và dự đoán <span className="text-blue-600 font-medium">tương lai</span>.
                </p>
            </div>
            <ContentDisplay activeSection={activeSection} />
        </div>
      </main>
    </div>
  );
}

export default App;