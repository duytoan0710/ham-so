import React from 'react';
import { SectionHeader } from '../ContentDisplay';

// A simple card component for the summary section
const SummaryCard: React.FC<{ number: string; title: string; children: React.ReactNode }> = ({ number, title, children }) => (
    <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm transition-all hover:shadow-lg hover:border-blue-300 h-full">
        <div className="flex items-center mb-4">
            <div className="flex-shrink-0 bg-blue-600 text-white rounded-full w-10 h-10 flex items-center justify-center font-bold text-lg mr-4">
                {number}
            </div>
            <h3 className="text-xl font-bold text-gray-800">{title}</h3>
        </div>
        <p className="text-gray-600 leading-relaxed text-justify">
            {children}
        </p>
    </div>
);

const SectionSummary: React.FC = () => {
  return (
    <div>
      <SectionHeader title="Hồi kết: Từ Đồ thị đến Tư duy Tối ưu" subtitle="Chúc mừng bạn đã hoàn thành hành trình khám phá ngôn ngữ của sự thay đổi!" />

      <p className="text-gray-700 leading-relaxed mb-12">
        Bạn không chỉ học cách vẽ đồ thị. Bạn đã học cách đọc và diễn giải câu chuyện mà mỗi hàm số kể lại. Hành trình của chúng ta đã đi qua bốn giai đoạn quan trọng, xây dựng nên một nền tảng vững chắc.
      </p>
      
      <div className="grid md:grid-cols-2 gap-8 mb-12">
        <SummaryCard number="1" title="Nắm vững Lý thuyết Cốt lõi">
          Bạn đã giải mã các khái niệm nền tảng: từ tập xác định, đạo hàm, chiều biến thiên cho đến giới hạn và các đường tiệm cận. Đây là những viên gạch đầu tiên xây dựng nên sự hiểu biết sâu sắc về hàm số.
        </SummaryCard>
        <SummaryCard number="2" title="Làm chủ Quy trình Khảo sát">
          Bạn đã học được một sơ đồ khảo sát bài bản, một quy trình có hệ thống để phân tích bất kỳ hàm số nào, tìm ra cực trị, điểm uốn và phác họa nên hình dáng hoàn chỉnh của nó qua bảng biến thiên.
        </SummaryCard>
        <SummaryCard number="3" title="Xây dựng Trực quan Trực tiếp">
          Thông qua các mô phỏng tương tác, bạn đã được "chạm" vào các tham số, xoay chuyển đồ thị, và xây dựng một cảm nhận trực quan sâu sắc về cách mỗi yếu tố ảnh hưởng đến hành vi chung của hàm số.
        </SummaryCard>
        <SummaryCard number="4" title="Giải quyết Vấn đề Thực tiễn">
          Cuối cùng, bạn đã kết nối lý thuyết với thực tế, áp dụng kiến thức để giải quyết các bài toán tối ưu hóa trong kinh tế, kỹ thuật, vật lý — biến những đường cong trừu tượng thành những quyết định hiệu quả nhất.
        </SummaryCard>
      </div>

       <div className="mt-12 bg-gradient-to-r from-blue-600 to-indigo-700 text-white p-8 rounded-xl shadow-2xl text-center">
            <h3 className="text-3xl font-extrabold mb-4">Kỹ năng Vàng: Tư duy Tối ưu</h3>
            <p className="text-lg text-blue-100 max-w-2xl mx-auto">
                Trên tất cả, kỹ năng quan trọng nhất bạn đã rèn luyện là <strong>tư duy tối ưu</strong>. Đó là khả năng nhìn vào một vấn đề, mô hình hóa nó bằng một hàm số, và sau đó sử dụng các công cụ giải tích để tìm ra giải pháp "tốt nhất" — lợi nhuận cao nhất, chi phí thấp nhất, thể tích lớn nhất.
            </p>
        </div>
        
        <p className="text-center text-gray-600 mt-12 text-lg">
            Đây không phải là điểm kết thúc, mà là một khởi đầu mới. Hãy tiếp tục áp dụng tư duy này để phân tích và giải quyết những vấn đề phức tạp hơn trong học tập và cuộc sống!
        </p>

    </div>
  );
};

export default SectionSummary;