
import React from 'react';
import { SectionHeader, SectionSubHeader } from '../ContentDisplay';

const SectionIntro: React.FC = () => {
  return (
    <div>
      <SectionHeader title="Mục tiêu bài học" subtitle="Các kiến thức và kỹ năng cần đạt được sau khi hoàn thành chuyên đề này." />
      
      <div className="bg-blue-50 border-l-4 border-blue-400 p-6 rounded-r-lg">
        <p className="text-gray-700 leading-relaxed">
          Chuyên đề "Khảo sát và vẽ đồ thị của hàm số" giúp học sinh nắm vững một trong những công cụ mạnh mẽ nhất của giải tích. Việc hiểu rõ hành vi của một hàm số thông qua đồ thị của nó là nền tảng cho nhiều lĩnh vực trong toán học và các ngành khoa học ứng dụng.
        </p>
      </div>

      <SectionSubHeader title="Mục tiêu chi tiết" />

      <ul className="space-y-4 text-gray-700 list-disc list-inside">
        <li>
          <span className="font-semibold">Nhận biết tiệm cận:</span> Có khả năng nhận biết được hình ảnh hình học của đường tiệm cận ngang, đường tiệm cận đứng, và đường tiệm cận xiên của đồ thị hàm số.
        </li>
        <li>
          <span className="font-semibold">Nắm vững sơ đồ khảo sát:</span> Mô tả và áp dụng được sơ đồ tổng quát để khảo sát hàm số, bao gồm các bước: tìm tập xác định, xét chiều biến thiên, tìm cực trị, tìm tiệm cận, lập bảng biến thiên, và vẽ đồ thị.
        </li>
        <li>
          <span className="font-semibold">Khảo sát các hàm số cụ thể:</span> Thực hành khảo sát và vẽ đồ thị thành thạo cho các hàm số dạng y = ax³ + bx² + cx + d, y = ax⁴ + bx² + c, và y = (ax+b)/(cx+d).
        </li>
        <li>
          <span className="font-semibold">Nhận biết tính đối xứng:</span> Xác định được trục đối xứng và tâm đối xứng của đồ thị các hàm số đã học.
        </li>
      </ul>
    </div>
  );
};

export default SectionIntro;
