
import React from 'react';
import { SectionHeader, SectionSubHeader } from '../ContentDisplay';

const SectionSchema: React.FC = () => {
  return (
    <div>
      <SectionHeader title="Sơ đồ khảo sát hàm số" subtitle="Một quy trình có hệ thống để phân tích toàn diện và vẽ đồ thị của một hàm số." />

      <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 rounded-r-lg">
        <p className="text-gray-800 leading-relaxed">
        Việc tuân theo một sơ đồ khảo sát chung giúp chúng ta không bỏ sót các đặc điểm quan trọng của hàm số, từ đó vẽ được đồ thị chính xác. Quy trình này kết hợp các công cụ từ giới hạn, đạo hàm để xây dựng một bức tranh hoàn chỉnh về hàm số.
        </p>
      </div>

      <SectionSubHeader title="Các bước khảo sát tổng quát" />

      <ol className="space-y-6">
        <li className="flex items-start">
          <div className="flex-shrink-0 bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold mr-4">1</div>
          <div>
            <h4 className="font-semibold text-lg">Tìm tập xác định của hàm số.</h4>
            <p className="text-gray-600">Xác định miền giá trị mà tại đó hàm số được định nghĩa. Ví dụ: với hàm phân thức, mẫu số phải khác 0.</p>
          </div>
        </li>
        <li className="flex items-start">
          <div className="flex-shrink-0 bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold mr-4">2</div>
          <div>
            <h4 className="font-semibold text-lg">Xét sự biến thiên.</h4>
            <ul className="list-disc list-inside text-gray-600 mt-2 space-y-1">
              <li>Tính đạo hàm y'.</li>
              <li>Tìm các điểm tại đó y' = 0 hoặc y' không xác định.</li>
              <li>Xét dấu của y' và suy ra các khoảng đồng biến, nghịch biến của hàm số.</li>
              <li>Tìm cực trị (cực đại, cực tiểu) của hàm số.</li>
            </ul>
          </div>
        </li>
        <li className="flex items-start">
          <div className="flex-shrink-0 bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold mr-4">3</div>
          <div>
            <h4 className="font-semibold text-lg">Tìm giới hạn và tiệm cận.</h4>
            <p className="text-gray-600">
                Tìm các giới hạn của hàm số tại vô cực và tại các điểm biên của tập xác định. Từ đó suy ra các đường tiệm cận (nếu có).
            </p>
          </div>
        </li>
         <li className="flex items-start">
          <div className="flex-shrink-0 bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold mr-4">4</div>
          <div>
            <h4 className="font-semibold text-lg">Lập bảng biến thiên.</h4>
            <p className="text-gray-600">
                Tổng hợp tất cả các kết quả về dấu của y', chiều biến thiên, cực trị, và giới hạn vào một bảng duy nhất. Bảng biến thiên cung cấp một cái nhìn tổng quan về hình dáng của đồ thị.
            </p>
          </div>
        </li>
         <li className="flex items-start">
          <div className="flex-shrink-0 bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold mr-4">5</div>
          <div>
            <h4 className="font-semibold text-lg">Vẽ đồ thị hàm số.</h4>
            <ul className="list-disc list-inside text-gray-600 mt-2 space-y-1">
                <li>Xác định các điểm đặc biệt: giao điểm với trục Ox, Oy, các điểm cực trị.</li>
                <li>Vẽ các đường tiệm cận.</li>
                <li>Dựa vào bảng biến thiên, vẽ đồ thị đi qua các điểm đặc biệt, bám sát các đường tiệm cận và thể hiện đúng chiều biến thiên.</li>
                <li>(Tùy chọn) Nhận xét về tính đối xứng của đồ thị nếu có.</li>
            </ul>
          </div>
        </li>
      </ol>
    </div>
  );
};

export default SectionSchema;
