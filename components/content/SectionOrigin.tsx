import React from 'react';
import { SectionHeader, SectionSubHeader } from '../ContentDisplay';

const SectionOrigin: React.FC = () => {
  return (
    <div>
      <SectionHeader title="Nguồn Cội của Khảo sát hàm số" subtitle="Hành trình từ những ý tưởng hình học cổ đại đến công cụ giải tích mạnh mẽ ngày nay." />

      <div className="bg-orange-50 border-l-4 border-orange-400 p-6 rounded-r-lg">
        <p className="text-gray-800 leading-relaxed">
          Khảo sát và vẽ đồ thị hàm số không phải là một phát kiến đơn lẻ, mà là đỉnh cao của hàng thế kỷ nỗ lực trí tuệ, kết hợp hai ý tưởng vĩ đại: sự hợp nhất của đại số và hình học, và sự ra đời của phép tính vi phân.
        </p>
      </div>

      <SectionSubHeader title="Hai cột trụ vĩ đại" />

      <div className="space-y-8">
        <div className="p-6 bg-white rounded-lg border border-gray-200 shadow-sm">
          <h3 className="text-xl font-semibold text-gray-800 mb-2">1. Hình học giải tích: Khi Hình ảnh gặp Công thức</h3>
          <p className="text-gray-700">
            Trước thế kỷ 17, hình học (của Euclid) và đại số tồn tại như hai thế giới riêng biệt. Các nhà toán học như <strong>René Descartes</strong> và <strong>Pierre de Fermat</strong> đã tạo nên một cuộc cách mạng khi giới thiệu hệ tọa độ. Lần đầu tiên, một phương trình đại số (như y = x²) có thể được biểu diễn bằng một hình ảnh hình học (đường parabol), và ngược lại. Điều này đã mở đường cho việc "nhìn thấy" các hàm số.
          </p>
        </div>
        
        <div className="p-6 bg-white rounded-lg border border-gray-200 shadow-sm">
          <h3 className="text-xl font-semibold text-gray-800 mb-2">2. Phép tính vi phân: Ngôn ngữ của sự thay đổi</h3>
          <p className="text-gray-700">
            Tuy nhiên, chỉ vẽ được đồ thị là chưa đủ. Các nhà khoa học muốn hiểu "hành vi" của nó: nó đi lên ở đâu, đi xuống ở đâu, đâu là điểm cao nhất, thấp nhất? <strong>Isaac Newton</strong> và <strong>Gottfried Wilhelm Leibniz</strong>, bằng việc phát minh ra phép tính vi phân (đạo hàm và tích phân), đã cung cấp chính xác công cụ để trả lời những câu hỏi đó. Đạo hàm cho chúng ta biết tốc độ thay đổi tức thời, giúp xác định các khoảng đồng biến, nghịch biến và các điểm cực trị một cách chính xác.
          </p>
        </div>
      </div>

      <div className="mt-12 bg-gray-100 p-6 rounded-lg">
        <h3 className="text-xl font-semibold text-center text-gray-800">Sự hội tụ</h3>
        <p className="text-gray-700 mt-3 text-center">
          Sơ đồ khảo sát hàm số mà chúng ta học ngày nay chính là sự kết hợp tuyệt vời của hai phát kiến này. Chúng ta dùng hình học giải tích để đặt hàm số lên một hệ tọa độ và dùng phép tính vi phân để phân tích chi tiết hình dáng, "tính cách" của nó.
        </p>
      </div>

    </div>
  );
};

export default SectionOrigin;
